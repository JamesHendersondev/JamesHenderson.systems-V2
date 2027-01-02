import { getCloudflareContext } from "@opennextjs/cloudflare";
import { lte } from "drizzle-orm";
import { ContactRequestSchema, ContactSubmissionResponseSchema } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { verifyAndConsumeAltchaSolution } from "@/server/security/altcha";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";
import { sendOperatorAlert, sendVisitorAck } from "@/server/services/email-service";
import { notifyNewLead } from "@/server/services/telegram-notifier";

const MAX_CONTACT_BODY_BYTES = 100 * 1024;
const CONTACT_LIMIT = 5;
const CONTACT_WINDOW_SECONDS = 10 * 60;

const scheduleBackgroundTask = async (task: Promise<unknown>): Promise<void> => {
  try {
    const { ctx } = await getCloudflareContext({ async: true });
    ctx.waitUntil(task);
  } catch (error) {
    logger.warn(
      { err: error },
      "Cloudflare execution context unavailable for waitUntil; awaiting background task inline",
    );
    try {
      await task;
    } catch (innerError) {
      logger.error({ err: innerError }, "Inline background task execution failed");
    }
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);

    const clientIp = extractClientIp(request);
    const ipHash = hashClientSubnet(clientIp);

    const rateResult = await checkRateLimit({
      key: `rl:contact:${ipHash}`,
      limit: CONTACT_LIMIT,
      windowSeconds: CONTACT_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Too many messages sent. Please wait before reaching out again.",
          code: "RATE_LIMITED",
          instance: "/api/contact",
        }),
        {
          status: 429,
          headers: {
            "content-type": "application/problem+json; charset=utf-8",
            "cache-control": "no-store",
            "retry-after": String(rateResult.retryAfterSeconds),
          },
        },
      );
    }

    const rawBody = await readJsonWithLimit(request, MAX_CONTACT_BODY_BYTES);
    const parsed = ContactRequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && fields[key] === undefined) {
          fields[key] = issue.message;
        }
      }
      throw new AppError("Invalid contact submission", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Please correct the highlighted fields.",
        fields,
      });
    }

    const isVerified = await verifyAndConsumeAltchaSolution(parsed.data.altcha);
    if (!isVerified) {
      throw new AppError("Human verification failed", {
        status: 422,
        code: "VERIFICATION_FAILED",
        publicDetail: "Verification failed, expired, or already used. Please try again.",
        fields: { altcha: "Verification check failed. Please retry." },
      });
    }

    const db = createDbClient();
    const inserted = await db
      .insert(contactInquiries)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
        locale: parsed.data.locale,
        ipHash,
      })
      .returning({
        id: contactInquiries.id,
        createdAt: contactInquiries.createdAt,
      });

    const leadRecord = inserted[0];
    if (!leadRecord) {
      throw new AppError("Failed to store contact inquiry", {
        status: 500,
        code: "DB_INSERT_ERROR",
        publicDetail: "Could not store your message. Please email directly.",
      });
    }

    await scheduleBackgroundTask(
      Promise.allSettled([
        sendVisitorAck({
          id: leadRecord.id,
          name: parsed.data.name,
          email: parsed.data.email,
          locale: parsed.data.locale,
        }),
        sendOperatorAlert({
          id: leadRecord.id,
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          locale: parsed.data.locale,
        }),
        notifyNewLead({
          id: leadRecord.id,
          locale: parsed.data.locale,
        }),
        db.delete(contactInquiries).where(lte(contactInquiries.expiresAt, new Date())),
      ]),
    );

    const responsePayload = ContactSubmissionResponseSchema.parse({
      id: leadRecord.id,
      receivedAt: leadRecord.createdAt.toISOString(),
      message: "Inquiry received.",
    });

    return Response.json(responsePayload, {
      status: 201,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    if (!(error instanceof AppError) || error.status >= 500) {
      logger.error({ err: error }, "Contact submission error");
    }
    return createProblemResponse(error, { instance: "/api/contact" });
  }
};
