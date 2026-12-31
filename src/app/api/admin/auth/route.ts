import { z } from "zod";
import { AppError, createProblemResponse } from "@/server/errors";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";
import {
  activateSessionJti,
  buildSessionClearCookie,
  buildSessionSetCookie,
  isSessionJtiActive,
  readSessionCookie,
  resolveAuthSecrets,
  revokeSessionJti,
  signSessionToken,
  verifyPasskey,
  verifySessionToken,
} from "@/server/security/session";

const MAX_AUTH_BODY_BYTES = 16 * 1024;
const LOGIN_LIMIT = 5;
const LOGIN_WINDOW_SECONDS = 15 * 60;

const LoginPayloadSchema = z.object({
  passkey: z.string().min(1, "Passkey is required.").max(256, "Passkey is too long."),
});

export const GET = async (request: Request): Promise<Response> => {
  try {
    const { sessionSecret } = resolveAuthSecrets();
    const token = readSessionCookie(request.headers.get("cookie"));
    const session = verifySessionToken(token, sessionSecret);

    if (session === null) {
      throw new AppError("Unauthenticated operator session", {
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

    return Response.json(
      {
        authenticated: true,
        expiresAt: new Date(session.exp * 1000).toISOString(),
      },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/auth" });
  }
};

export const POST = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    const { passkey: expectedPasskey, sessionSecret } = resolveAuthSecrets();

    const ipHash = hashClientSubnet(extractClientIp(request));
    const rateResult = await checkRateLimit({
      key: `rl:admin-login:${ipHash}`,
      limit: LOGIN_LIMIT,
      windowSeconds: LOGIN_WINDOW_SECONDS,
    });

    if (!rateResult.allowed) {
      return new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Too Many Requests",
          status: 429,
          detail: "Too many sign-in attempts. Please wait and try again.",
          code: "RATE_LIMITED",
          instance: "/api/admin/auth",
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

    const rawBody = await readJsonWithLimit(request, MAX_AUTH_BODY_BYTES);
    const parsed = LoginPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && fields[key] === undefined) {
          fields[key] = issue.message;
        }
      }
      throw new AppError("Invalid login request body", {
        status: 422,
        code: "VALIDATION_ERROR",
        publicDetail: "Please enter a valid passkey.",
        fields,
      });
    }

    if (!verifyPasskey(parsed.data.passkey, expectedPasskey, sessionSecret)) {
      throw new AppError("Invalid operator passkey", {
        status: 401,
        code: "INVALID_CREDENTIALS",
        publicDetail: "Invalid credentials.",
      });
    }

    const { token, session } = signSessionToken(sessionSecret);
    await activateSessionJti(session.jti);

    return Response.json(
      {
        authenticated: true,
        expiresAt: new Date(session.exp * 1000).toISOString(),
      },
      {
        status: 200,
        headers: {
          "cache-control": "no-store",
          "set-cookie": buildSessionSetCookie(token),
        },
      },
    );
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/auth" });
  }
};

export const DELETE = async (request: Request): Promise<Response> => {
  try {
    verifySameOrigin(request);
    const { sessionSecret } = resolveAuthSecrets();
    const token = readSessionCookie(request.headers.get("cookie"));
    const session = verifySessionToken(token, sessionSecret);
    if (session !== null) {
      await revokeSessionJti(session.jti);
    }

    return Response.json(
      { authenticated: false },
      {
        status: 200,
        headers: {
          "cache-control": "no-store",
          "set-cookie": buildSessionClearCookie(),
        },
      },
    );
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/admin/auth" });
  }
};
