import { WebVitalMetricSchema } from "@/server/contracts";
import { AppError, createProblemResponse } from "@/server/errors";
import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";

const MAX_VITALS_BODY_BYTES = 16 * 1024;
const VITALS_LIMIT = 60;
const VITALS_WINDOW_SECONDS = 60;

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);

    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:vitals:${ipHash}`,
      limit: VITALS_LIMIT,
      windowSeconds: VITALS_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Telemetry rate limit exceeded.",
          code: "RATE_LIMITED",
          instance: "/api/vitals",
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

    const rawBody = await readJsonWithLimit(request, MAX_VITALS_BODY_BYTES);
    const parsed = WebVitalMetricSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && fields[key] === undefined) {
          fields[key] = issue.message;
        }
      }
      throw new AppError("Invalid Web Vital metric payload", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Invalid metric payload.",
        fields,
      });
    }

    logger.info(
      {
        event: "web_vital",
        metric: {
          id: parsed.data.id,
          name: parsed.data.name,
          value: parsed.data.value,
          rating: parsed.data.rating,
          ...(parsed.data.delta !== undefined ? { delta: parsed.data.delta } : {}),
          ...(parsed.data.navigationType !== undefined
            ? { navigationType: parsed.data.navigationType }
            : {}),
          path: parsed.data.path,
        },
      },
      "Recorded Core Web Vital",
    );

    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/vitals" });
  }
};
