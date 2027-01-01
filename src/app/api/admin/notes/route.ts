import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { AdminNoteDtoSchema, AdminNoteSchema } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { verifySameOrigin } from "@/server/security/origin-guard";
import {
  isSessionJtiActive,
  readSessionCookie,
  resolveAuthSecrets,
  verifySessionToken,
} from "@/server/security/session";

const MAX_NOTE_BODY_BYTES = 64 * 1024;
const UuidSchema = z.uuid();

const assertAuthenticatedOperator = async (request: Request): Promise<void> => {
  const { sessionSecret } = resolveAuthSecrets();
  const token = readSessionCookie(request.headers.get("cookie"));
  const session = verifySessionToken(token, sessionSecret);
  if (session === null) {
    throw new AppError("Unauthenticated notes access", {
      status: 401,
      code: "UNAUTHORIZED",
      publicDetail: "Authentication required.",
    });
  }
  const isActive = await isSessionJtiActive(session.jti);
  if (!isActive) {
    throw new AppError("Revoked operator session", {
      status: 401,
      code: "UNAUTHORIZED",
      publicDetail: "Session has been revoked.",
    });
  }
};

const parseNoteId = (request: Request): string => {
  const raw = new URL(request.url).searchParams.get("id")?.trim();
  const parsed = UuidSchema.safeParse(raw);
  if (!parsed.success) {
    throw new AppError("Invalid or missing note UUID", {
      status: 400,
      code: "INVALID_PARAM",
      publicDetail: "Valid note ID is required.",
    });
  }
  return parsed.data;
};

const extractFieldErrors = (
  issues: readonly {
    readonly path: readonly PropertyKey[];
    readonly message: string;
  }[],
): Record<string, string> => {
  const fields: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && fields[key] === undefined) {
      fields[key] = issue.message;
    }
  }
  return fields;
};

const toNullableText = (value: string | undefined): string | null => {
  if (value === undefined) {
    return null;
  }
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
};

const isUniqueViolation = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) {
    return false;
  }
  const record = error as { readonly code?: unknown; readonly cause?: unknown };
  if (record.code === "23505") {
    return true;
  }
  if (typeof record.cause === "object" && record.cause !== null) {
    return (record.cause as { readonly code?: unknown }).code === "23505";
  }
  return false;
};

export const GET = async (request: Request): Promise<Response> => {
  try {
    await assertAuthenticatedOperator(request);
    const db = createDbClient();
    const rows = await db.select().from(notes).orderBy(desc(notes.publishedAt));

    const dtos = rows.map((r) =>
      AdminNoteDtoSchema.parse({
        id: r.id,
        slug: r.slug,
        topic: r.topic,
        titleEn: r.titleEn,
        titleDe: r.titleDe,
        summaryEn: r.summaryEn,
        summaryDe: r.summaryDe,
        p1En: r.p1En,
        p1De: r.p1De,
        p2En: r.p2En,
        p2De: r.p2De,
        sidenoteEn: r.sidenoteEn ?? undefined,
        sidenoteDe: r.sidenoteDe ?? undefined,
        codeSnippet: r.codeSnippet ?? undefined,
        codeFilename: r.codeFilename ?? undefined,
        codeLang: r.codeLang ?? "typescript",
        readTimeMinutes: r.readTimeMinutes,
        relatedCaseStudySlug: r.relatedCaseStudySlug ?? undefined,
        publishedAt: r.publishedAt,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      }),
    );

    return Response.json(
      { notes: dtos, total: dtos.length },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to fetch admin notes");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    await assertAuthenticatedOperator(request);

    const rawBody = await readJsonWithLimit(request, MAX_NOTE_BODY_BYTES);
    const parsed = AdminNoteSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields = extractFieldErrors(parsed.error.issues);
      const firstError = Object.values(fields)[0] ?? "Invalid note form submission.";
      throw new AppError("Invalid note payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: firstError,
        fields,
      });
    }

    const db = createDbClient();
    const inserted = await db
      .insert(notes)
      .values({
        slug: parsed.data.slug,
        topic: parsed.data.topic,
        titleEn: parsed.data.titleEn,
        titleDe: parsed.data.titleDe,
        summaryEn: parsed.data.summaryEn,
        summaryDe: parsed.data.summaryDe,
        p1En: parsed.data.p1En,
        p1De: parsed.data.p1De,
        p2En: parsed.data.p2En,
        p2De: parsed.data.p2De,
        sidenoteEn: toNullableText(parsed.data.sidenoteEn),
        sidenoteDe: toNullableText(parsed.data.sidenoteDe),
        codeSnippet:
          parsed.data.codeSnippet !== undefined && parsed.data.codeSnippet.trim() !== ""
            ? parsed.data.codeSnippet
            : null,
        codeFilename: toNullableText(parsed.data.codeFilename),
        codeLang: parsed.data.codeLang,
        readTimeMinutes: parsed.data.readTimeMinutes,
        relatedCaseStudySlug: parsed.data.relatedCaseStudySlug ?? null,
        publishedAt: parsed.data.publishedAt,
      })
      .returning({ id: notes.id, slug: notes.slug });

    return Response.json(
      { created: true, note: inserted[0] },
      { status: 201, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return createProblemResponse(
        new AppError("Duplicate note slug", {
          status: 409,
          code: "CONFLICT",
          publicDetail: "A note with that slug already exists.",
        }),
        { instance: "/api/admin/notes" },
      );
    }
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to create admin note");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const PUT = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    await assertAuthenticatedOperator(request);
    const id = parseNoteId(request);

    const rawBody = await readJsonWithLimit(request, MAX_NOTE_BODY_BYTES);
    const parsed = AdminNoteSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields = extractFieldErrors(parsed.error.issues);
      const firstError = Object.values(fields)[0] ?? "Invalid note form submission.";
      throw new AppError("Invalid note payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: firstError,
        fields,
      });
    }

    const db = createDbClient();
    const updated = await db
      .update(notes)
      .set({
        slug: parsed.data.slug,
        topic: parsed.data.topic,
        titleEn: parsed.data.titleEn,
        titleDe: parsed.data.titleDe,
        summaryEn: parsed.data.summaryEn,
        summaryDe: parsed.data.summaryDe,
        p1En: parsed.data.p1En,
        p1De: parsed.data.p1De,
        p2En: parsed.data.p2En,
        p2De: parsed.data.p2De,
        sidenoteEn: toNullableText(parsed.data.sidenoteEn),
        sidenoteDe: toNullableText(parsed.data.sidenoteDe),
        codeSnippet:
          parsed.data.codeSnippet !== undefined && parsed.data.codeSnippet.trim() !== ""
            ? parsed.data.codeSnippet
            : null,
        codeFilename: toNullableText(parsed.data.codeFilename),
        codeLang: parsed.data.codeLang,
        readTimeMinutes: parsed.data.readTimeMinutes,
        relatedCaseStudySlug: parsed.data.relatedCaseStudySlug ?? null,
        publishedAt: parsed.data.publishedAt,
        updatedAt: new Date(),
      })
      .where(eq(notes.id, id))
      .returning({ id: notes.id });

    if (updated.length === 0) {
      throw new AppError("Note not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Note not found.",
      });
    }

    return Response.json(
      { updated: true, id },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return createProblemResponse(
        new AppError("Duplicate note slug", {
          status: 409,
          code: "CONFLICT",
          publicDetail: "A note with that slug already exists.",
        }),
        { instance: "/api/admin/notes" },
      );
    }
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to update admin note");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    await assertAuthenticatedOperator(request);
    const id = parseNoteId(request);

    const db = createDbClient();
    const deleted = await db.delete(notes).where(eq(notes.id, id)).returning({ id: notes.id });

    if (deleted.length === 0) {
      throw new AppError("Note not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Note not found.",
      });
    }

    return Response.json(
      { deleted: true, id },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to delete admin note");
    }
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};
