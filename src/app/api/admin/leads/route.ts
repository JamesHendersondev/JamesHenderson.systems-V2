import { asc, desc, eq, gt, inArray, lte } from "drizzle-orm";
import { z } from "zod";
import {
  AdminLeadsResponseSchema,
  type ContactReplyDto,
  PatchLeadRequestSchema,
  toContactLeadDto,
  toContactReplyDto,
} from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { contactReplies } from "@/server/db/schema/contact-reply";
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

const MAX_LEADS_RETURNED = 100;
const UuidSchema = z.uuid();

const assertAuthenticatedOperator = async (request: Request): Promise<void> => {
  const { sessionSecret } = resolveAuthSecrets();
  const token = readSessionCookie(request.headers.get("cookie"));
  const session = verifySessionToken(token, sessionSecret);
  if (session === null) {
    throw new AppError("Unauthenticated leads access", {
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

const parseInquiryId = (request: Request): string => {
  const raw = new URL(request.url).searchParams.get("id")?.trim();
  const parsed = UuidSchema.safeParse(raw);
  if (!parsed.success) {
    throw new AppError("Invalid or missing inquiry UUID", {
      status: 400,
      code: "INVALID_PARAM",
      publicDetail: "Valid inquiry ID is required.",
    });
  }
  return parsed.data;
};

export const GET = async (request: Request): Promise<Response> => {
  try {
    await assertAuthenticatedOperator(request);
    const db = createDbClient();
    const now = new Date();
    const startMs = performance.now();

    await db.delete(contactInquiries).where(lte(contactInquiries.expiresAt, now));

    const rows = await db
      .select({
        id: contactInquiries.id,
        name: contactInquiries.name,
        email: contactInquiries.email,
        message: contactInquiries.message,
        locale: contactInquiries.locale,
        readAt: contactInquiries.readAt,
        createdAt: contactInquiries.createdAt,
        expiresAt: contactInquiries.expiresAt,
      })
      .from(contactInquiries)
      .where(gt(contactInquiries.expiresAt, now))
      .orderBy(desc(contactInquiries.createdAt))
      .limit(MAX_LEADS_RETURNED);

    const inquiryIds = rows.map((row) => row.id);
    const replyRows =
      inquiryIds.length > 0
        ? await db
            .select({
              id: contactReplies.id,
              inquiryId: contactReplies.inquiryId,
              direction: contactReplies.direction,
              subject: contactReplies.subject,
              body: contactReplies.body,
              resendMessageId: contactReplies.resendMessageId,
              sentAt: contactReplies.sentAt,
            })
            .from(contactReplies)
            .where(inArray(contactReplies.inquiryId, inquiryIds))
            .orderBy(asc(contactReplies.sentAt))
        : [];

    const queryLatencyMs = Number((performance.now() - startMs).toFixed(2));

    const repliesByInquiry = new Map<string, ContactReplyDto[]>();
    for (const replyRow of replyRows) {
      const bucket = repliesByInquiry.get(replyRow.inquiryId) ?? [];
      bucket.push(toContactReplyDto(replyRow));
      repliesByInquiry.set(replyRow.inquiryId, bucket);
    }

    const leads = rows.map((row) => toContactLeadDto(row, repliesByInquiry.get(row.id) ?? []));
    const responseBody = AdminLeadsResponseSchema.parse({
      leads,
      total: leads.length,
      queryLatencyMs,
    });

    return Response.json(responseBody, {
      status: 200,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to fetch admin leads from database");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};

export const PATCH = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    await assertAuthenticatedOperator(request);
    const id = parseInquiryId(request);

    const rawBody = await readJsonWithLimit(request, 16 * 1024);
    const parsed = PatchLeadRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new AppError("Invalid patch lead payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Invalid update payload.",
      });
    }

    const db = createDbClient();
    const readAtValue = parsed.data.read ? new Date() : null;

    const updated = await db
      .update(contactInquiries)
      .set({ readAt: readAtValue })
      .where(eq(contactInquiries.id, id))
      .returning({ id: contactInquiries.id, readAt: contactInquiries.readAt });

    if (updated.length === 0) {
      throw new AppError("Inquiry not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Inquiry not found.",
      });
    }

    return Response.json(
      {
        updated: true,
        id,
        readAt: updated[0]?.readAt ? updated[0].readAt.toISOString() : null,
      },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to update admin lead");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    await assertAuthenticatedOperator(request);
    const id = parseInquiryId(request);

    const db = createDbClient();
    const deleted = await db
      .delete(contactInquiries)
      .where(eq(contactInquiries.id, id))
      .returning({ id: contactInquiries.id });

    if (deleted.length === 0) {
      throw new AppError("Inquiry not found", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Inquiry not found.",
      });
    }

    return Response.json(
      { deleted: true, id },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to delete admin lead");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};
