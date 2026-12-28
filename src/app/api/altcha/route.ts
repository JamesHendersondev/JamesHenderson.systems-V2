import { createProblemResponse } from "@/server/errors";
import { createAltchaChallenge } from "@/server/security/altcha";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { checkRateLimit } from "@/server/security/rate-limiter";

const ALTCHA_LIMIT = 30;
const ALTCHA_WINDOW_SECONDS = 60;

export const GET = async (request: Request): Promise<Response> => {
  try {
    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:altcha:${ipHash}`,
      limit: ALTCHA_LIMIT,
      windowSeconds: ALTCHA_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Too many verification challenges requested. Please wait shortly.",
          code: "RATE_LIMITED",
          instance: "/api/altcha",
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

    const challenge = createAltchaChallenge();
    return Response.json(challenge, {
      status: 200,
      headers: {
        "cache-control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/altcha" });
  }
};
