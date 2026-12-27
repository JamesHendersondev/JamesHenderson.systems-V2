import { desc, eq } from "drizzle-orm";
import { AdminNoteDtoSchema, AdminNoteSchema } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";
import { AppError, createProblemResponse } from "@/server/errors";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { verifySameOrigin } from "@/server/security/origin-guard";
import {
  readSessionCookie,
  resolveAuthSecrets,
  verifySessionToken,
} from "@/server/security/session";

const MAX_NOTE_BODY_BYTES = 64 * 1024;

const assertAuthenticatedOperator = (request: Request): void => {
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
};

export const GET = async (request: Request): Promise<Response> => {
  try {
    assertAuthenticatedOperator(request);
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
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);

    const rawBody = await readJsonWithLimit(request, MAX_NOTE_BODY_BYTES);
    const parsed = AdminNoteSchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new AppError("Invalid note payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Invalid note form submission.",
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
        sidenoteEn: parsed.data.sidenoteEn ?? null,
        sidenoteDe: parsed.data.sidenoteDe ?? null,
        codeSnippet: parsed.data.codeSnippet ?? null,
        codeFilename: parsed.data.codeFilename ?? null,
        codeLang: parsed.data.codeLang,
        readTimeMinutes: parsed.data.readTimeMinutes,
        relatedCaseStudySlug: parsed.data.relatedCaseStudySlug ?? null,
        publishedAt: parsed.data.publishedAt,
      })
      .returning({ id: notes.id, slug: notes.slug });

    return Response.json({ created: true, note: inserted[0] }, { status: 201 });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const PUT = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);

    const url = new URL(request.url);
    const id = url.searchParams.get("id")?.trim();
    if (!id) {
      throw new AppError("Missing note id", {
        status: 400,
        code: "INVALID_PARAM",
        publicDetail: "Note ID required.",
      });
    }

    const rawBody = await readJsonWithLimit(request, MAX_NOTE_BODY_BYTES);
    const parsed = AdminNoteSchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new AppError("Invalid note payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Invalid note form submission.",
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
        sidenoteEn: parsed.data.sidenoteEn ?? null,
        sidenoteDe: parsed.data.sidenoteDe ?? null,
        codeSnippet: parsed.data.codeSnippet ?? null,
        codeFilename: parsed.data.codeFilename ?? null,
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

    return Response.json({ updated: true, id }, { status: 200 });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);

    const url = new URL(request.url);
    const id = url.searchParams.get("id")?.trim();
    if (!id) {
      throw new AppError("Missing note id", {
        status: 400,
        code: "INVALID_PARAM",
        publicDetail: "Note ID required.",
      });
    }

    const db = createDbClient();
    const deleted = await db.delete(notes).where(eq(notes.id, id)).returning({ id: notes.id });

    if (deleted.length === 0) {
      throw new AppError("Note not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Note not found.",
      });
    }

    return Response.json({ deleted: true, id }, { status: 200 });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/notes" });
  }
};
