import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";
import { resolveUpstashCredentials } from "@/server/security/rate-limiter";

export const SESSION_COOKIE_NAME = "__Host-operator_session";
export const SESSION_TTL_SECONDS = 24 * 60 * 60;

const SessionPayloadSchema = z.object({
  sub: z.literal("operator"),
  iat: z.number().int().nonnegative(),
  exp: z.number().int().positive(),
  jti: z.uuid(),
});

export type OperatorSession = z.infer<typeof SessionPayloadSchema>;

export interface AuthSecrets {
  readonly passkey: string;
  readonly sessionSecret: string;
}

export const resolveAuthSecrets = (overrides?: Partial<AuthSecrets>): AuthSecrets => {
  const env =
    overrides?.passkey === undefined || overrides?.sessionSecret === undefined
      ? getServerEnv()
      : null;
  const passkey = (overrides?.passkey ?? env?.ADMIN_PASSKEY)?.trim();
  const sessionSecret = (overrides?.sessionSecret ?? env?.ADMIN_SESSION_SECRET)?.trim();

  if (!passkey || !sessionSecret) {
    throw new AppError("ADMIN_PASSKEY or ADMIN_SESSION_SECRET is missing", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is incomplete.",
    });
  }

  if (passkey === sessionSecret) {
    throw new AppError("ADMIN_SESSION_SECRET must differ from ADMIN_PASSKEY", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is invalid.",
    });
  }

  return { passkey, sessionSecret };
};

const computeDigest = (secret: string, value: string): Buffer =>
  createHmac("sha256", secret).update(value).digest();

export const verifyPasskey = (
  providedPasskey: string,
  expectedPasskey: string,
  sessionSecret: string,
): boolean => {
  const providedDigest = computeDigest(sessionSecret, providedPasskey);
  const expectedDigest = computeDigest(sessionSecret, expectedPasskey);
  return timingSafeEqual(providedDigest, expectedDigest);
};

export const signSessionToken = (
  sessionSecret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): { readonly token: string; readonly session: OperatorSession } => {
  const session: OperatorSession = {
    sub: "operator",
    iat: nowSeconds,
    exp: nowSeconds + SESSION_TTL_SECONDS,
    jti: randomUUID(),
  };
  const encodedPayload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const signature = computeDigest(sessionSecret, encodedPayload).toString("base64url");
  return {
    token: `${encodedPayload}.${signature}`,
    session,
  };
};

export const verifySessionToken = (
  rawToken: string | null | undefined,
  sessionSecret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): OperatorSession | null => {
  if (!rawToken) {
    return null;
  }
  const parts = rawToken.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const encodedPayload = parts[0];
  const encodedSig = parts[1];
  if (!encodedPayload || !encodedSig) {
    return null;
  }

  const expectedDigest = computeDigest(sessionSecret, encodedPayload);
  let providedDigest: Buffer;
  try {
    providedDigest = Buffer.from(encodedSig, "base64url");
  } catch {
    return null;
  }

  if (providedDigest.length !== expectedDigest.length) {
    return null;
  }
  if (!timingSafeEqual(providedDigest, expectedDigest)) {
    return null;
  }

  let parsedJson: unknown;
  try {
    const rawJson = Buffer.from(encodedPayload, "base64url").toString("utf8");
    parsedJson = JSON.parse(rawJson) as unknown;
  } catch {
    return null;
  }

  const parsed = SessionPayloadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return null;
  }
  if (nowSeconds >= parsed.data.exp || parsed.data.iat > nowSeconds + 60) {
    return null;
  }
  return parsed.data;
};

export const activateSessionJti = async (
  jti: string,
  ttlSeconds = SESSION_TTL_SECONDS,
): Promise<void> => {
  const { url, token } = resolveUpstashCredentials();
  await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify([["SET", `session:active:${jti}`, "1", "EX", String(ttlSeconds)]]),
    signal: AbortSignal.timeout(3000),
  });
};

export const isSessionJtiActive = async (jti: string): Promise<boolean> => {
  try {
    const { url, token } = resolveUpstashCredentials();
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([["GET", `session:active:${jti}`]]),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      return false;
    }
    const data = (await res.json()) as readonly [{ readonly result?: unknown }];
    return data[0]?.result === "1";
  } catch {
    return false;
  }
};

export const revokeSessionJti = async (jti: string): Promise<void> => {
  try {
    const { url, token } = resolveUpstashCredentials();
    await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([["DEL", `session:active:${jti}`]]),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Best-effort cleanup on logout; token exp expires in 24h regardless
  }
};

export const readSessionCookie = (cookieHeader: string | null): string | null => {
  if (!cookieHeader) {
    return null;
  }
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const eqIndex = pair.indexOf("=");
    if (eqIndex === -1) {
      continue;
    }
    const name = pair.slice(0, eqIndex).trim();
    if (name === SESSION_COOKIE_NAME) {
      const value = pair.slice(eqIndex + 1).trim();
      return value === "" ? null : value;
    }
  }
  return null;
};

export const buildSessionSetCookie = (token: string): string =>
  `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=${SESSION_TTL_SECONDS}`;

export const buildSessionClearCookie = (): string =>
  `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age=0`;
