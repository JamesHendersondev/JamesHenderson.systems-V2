import { randomUUID } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import {
  CreateLeadReplyRequestSchema,
  CreateLeadReplyResponseSchema,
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
import { isEmailConfigured, sendOperatorReply } from "@/server/services/email-service";

const MAX_REPLY_BODY_BYTES = 32 * 1024;

const assertAuthenticatedOperator = async (request: Request): Promise<void> => {
  const { sessionSecret } = resolveAuthSecrets();
  const token = readSessionCookie(request.headers.get("cookie"));
  const session = verifySessionToken(token, sessionSecret);
  if (session === null) {
    throw new AppError("Unauthenticated lead reply attempt", {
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

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    await assertAuthenticatedOperator(request);

    const rawBody = await readJsonWithLimit(request, MAX_REPLY_BODY_BYTES);
    const parsed = CreateLeadReplyRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields = extractFieldErrors(parsed.error.issues);
      const firstError = Object.values(fields)[0] ?? "Please check the reply subject and body.";
      throw new AppError("Invalid reply payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: firstError,
        fields,
      });
    }

    if (!isEmailConfigured()) {
      throw new AppError("RESEND_API_KEY is not configured", {
        status: 503,
        code: "EMAIL_UNAVAILABLE",
        publicDetail: "Email service is not configured on this server.",
      });
    }

    const db = createDbClient();
    const now = new Date();
    const matchingInquiries = await db
      .select({
        id: contactInquiries.id,
        email: contactInquiries.email,
      })
      .from(contactInquiries)
      .where(
        and(eq(contactInquiries.id, parsed.data.inquiryId), gt(contactInquiries.expiresAt, now)),
      )
      .limit(1);

    const inquiry = matchingInquiries[0];
    if (inquiry === undefined) {
      throw new AppError("Inquiry not found or expired", {
        status: 404,
        code: "NOT_FOUND",
        publicDetail: "Inquiry not found or already expired.",
      });
    }

    const replyId = parsed.data.clientRequestId ?? randomUUID();
    const sendResult = await sendOperatorReply({
      to: inquiry.email,
      subject: parsed.data.subject,
      body: parsed.data.body,
      idempotencyKey: `lead-reply:${replyId}`,
    });

    if (!sendResult.ok) {
      throw new AppError("Resend reply delivery failed", {
        status: sendResult.reason === "unconfigured" ? 503 : 502,
        code: sendResult.reason === "unconfigured" ? "EMAIL_UNAVAILABLE" : "EMAIL_DELIVERY_FAILED",
        publicDetail:
          sendResult.reason === "unconfigured"
            ? "Email service is not configured on this server."
            : "Reply could not be delivered via email. Nothing was saved.",
      });
    }

    const inserted = await db
      .insert(contactReplies)
      .values({
        id: replyId,
        inquiryId: inquiry.id,
        direction: "outbound",
        subject: parsed.data.subject,
        body: parsed.data.body,
        resendMessageId: sendResult.messageId,
      })
      .onConflictDoNothing({ target: contactReplies.id })
      .returning();

    let savedRow = inserted[0];
    const created = savedRow !== undefined;

    if (savedRow === undefined) {
      const existing = await db
        .select()
        .from(contactReplies)
        .where(eq(contactReplies.id, replyId))
        .limit(1);
      savedRow = existing[0];
    }

    if (savedRow === undefined) {
      throw new AppError("Failed to persist confirmed reply record", {
        status: 500,
        code: "DB_INSERT_ERROR",
        publicDetail: "Email sent, but reply record could not be loaded.",
      });
    }

    const responseBody = CreateLeadReplyResponseSchema.parse({
      created,
      reply: toContactReplyDto(savedRow),
    });

    return Response.json(responseBody, {
      status: created ? 201 : 200,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Failed to send operator lead reply");
    }
    return createProblemResponse(error, { instance: "/api/admin/leads/reply" });
  }
};
