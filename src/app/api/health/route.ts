import { getCloudflareContext } from "@opennextjs/cloudflare";
import { lte, sql } from "drizzle-orm";
import { createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { logger } from "@/server/logger";

const extractCfRayColo = (cfRayHeader: string | null): string | null => {
  if (!cfRayHeader) {
    return null;
  }
  const match = /-([A-Z]{3})$/.exec(cfRayHeader.trim());
  return match?.[1] ?? null;
};

const resolveEdgeMetadata = async (request: Request) => {
  try {
    const { cf } = await getCloudflareContext({ async: true });
    const cfRecord = cf as { readonly colo?: unknown; readonly tlsVersion?: unknown } | undefined;
    const colo =
      typeof cfRecord?.colo === "string"
        ? cfRecord.colo
        : extractCfRayColo(request.headers.get("cf-ray"));
    const tlsVersion = typeof cfRecord?.tlsVersion === "string" ? cfRecord.tlsVersion : null;
    return {
      runtime: "cloudflare" as const,
      edgePop: colo,
      tlsVersion,
    };
  } catch {
    const colo = extractCfRayColo(request.headers.get("cf-ray"));
    return {
      runtime: colo !== null ? ("cloudflare" as const) : ("node" as const),
      edgePop: colo,
      tlsVersion: null,
    };
  }
};

export const GET = async (request: Request): Promise<Response> => {
  const probe = new URL(request.url).searchParams.get("probe");
  const edgeMeta = await resolveEdgeMetadata(request);

  if (probe === "live") {
    return Response.json(
      {
        status: "LIVE",
        ...edgeMeta,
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
        ...edgeMeta,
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
        ...edgeMeta,
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: { "cache-control": "no-store" },
      },
    );
  }
};
