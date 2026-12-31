import { lte, sql } from "drizzle-orm";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { logger } from "@/server/logger";

export const GET = async (request: Request): Promise<Response> => {
  const probe = new URL(request.url).searchParams.get("probe");
  if (probe === "live") {
    return Response.json(
      {
        status: "LIVE",
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: { "cache-control": "no-store" },
      },
    );
  }

  const startMs = performance.now();
  try {
    const db = createDbClient();
    await db.execute(sql`SELECT 1`);
    await db.delete(contactInquiries).where(lte(contactInquiries.expiresAt, new Date()));
    const dbLatencyMs = Number((performance.now() - startMs).toFixed(2));

    return Response.json(
      {
        status: "READY",
        dbLatencyMs,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: { "cache-control": "no-store" },
      },
    );
  } catch (error) {
    logger.error({ err: error }, "Database readiness probe failed");
    return Response.json(
      {
        status: "DEGRADED",
        code: "DB_UNAVAILABLE",
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: { "cache-control": "no-store" },
      },
    );
  }
};
