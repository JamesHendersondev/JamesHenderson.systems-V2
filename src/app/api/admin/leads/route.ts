import { desc, eq } from "drizzle-orm";
import {
  AdminLeadsResponseSchema,
  PatchLeadRequestSchema,
  toContactLeadDto,
} from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { verifySameOrigin } from "@/server/security/origin-guard";
import {
  readSessionCookie,
  resolveAuthSecrets,
  verifySessionToken,
} from "@/server/security/session";

const MAX_LEADS_RETURNED = 100;

const assertAuthenticatedOperator = (request: Request): void => {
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
};

export const GET = async (request: Request): Promise<Response> => {
  try {
    assertAuthenticatedOperator(request);
    const db = createDbClient();
    const startMs = performance.now();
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

export const PATCH = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);

    const url = new URL(request.url);
    const id = url.searchParams.get("id")?.trim();
    if (!id) {
      throw new AppError("Missing inquiry id query parameter", {
        status: 400,
        code: "INVALID_PARAM",
        publicDetail: "Inquiry ID is required.",
      });
    }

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
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    assertAuthenticatedOperator(request);

    const url = new URL(request.url);
    const id = url.searchParams.get("id")?.trim();
    if (!id) {
      throw new AppError("Missing inquiry id query parameter", {
        status: 400,
        code: "INVALID_PARAM",
        publicDetail: "Inquiry ID is required.",
      });
    }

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
    return createProblemResponse(error, { instance: "/api/admin/leads" });
  }
};
