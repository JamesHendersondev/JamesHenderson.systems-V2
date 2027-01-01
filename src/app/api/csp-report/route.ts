import { logger } from "@/server/logger";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { checkRateLimit } from "@/server/security/rate-limiter";

const MAX_CSP_BODY_BYTES = 16 * 1024;
const CSP_REPORT_LIMIT = 60;
const CSP_WINDOW_SECONDS = 60;

export const POST = async (request: Request): Promise<Response> => {
  try {
    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:csp-report:${ipHash}`,
      limit: CSP_REPORT_LIMIT,
      windowSeconds: CSP_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(null, {
        status: 429,
        headers: { "cache-control": "no-store" },
      });
    }

    const payload = await readJsonWithLimit(request, MAX_CSP_BODY_BYTES);
    logger.warn(
      { event: "csp_violation", report: payload },
      "Browser Content-Security-Policy violation report received",
    );

    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  } catch {
    return new Response(null, {
      status: 204,
      headers: { "cache-control": "no-store" },
    });
  }
};
