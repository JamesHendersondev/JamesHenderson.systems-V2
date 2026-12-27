import { desc } from "drizzle-orm";
import { AdminLeadsResponseSchema, toContactLeadDto } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import {
  readSessionCookie,
  resolveAuthSecrets,
  verifySessionToken,
} from "@/server/security/session";

const MAX_LEADS_RETURNED = 100;

export const GET = async (request: Request): Promise<Response> => {
  try {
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

    const db = createDbClient();
    const startMs = performance.now();
    const rows = await db
      .select({
        id: contactInquiries.id,
        name: contactInquiries.name,
        email: contactInquiries.email,
        message: contactInquiries.message,
        locale: contactInquiries.locale,
        createdAt: contactInquiries.createdAt,
        expiresAt: contactInquiries.expiresAt,
      })
      .from(contactInquiries)
      .orderBy(desc(contactInquiries.createdAt))
      .limit(MAX_LEADS_RETURNED);
    const queryLatencyMs = Number((performance.now() - startMs).toFixed(2));

    const leads = rows.map((row) => toContactLeadDto(row));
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
    logger.error({ err: error }, "Failed to fetch admin leads from database");
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};
