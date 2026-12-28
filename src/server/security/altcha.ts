import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";
import { resolveUpstashCredentials } from "@/server/security/rate-limiter";

export const ALTCHA_CHALLENGE_TTL_MS = 15 * 60 * 1000;
export const ALTCHA_MAX_NUMBER = 25_000;

export interface AltchaChallenge {
  readonly algorithm: "SHA-256";
  readonly challenge: string;
  readonly maxnumber: number;
  readonly salt: string;
  readonly signature: string;
}

const AltchaPayloadSchema = z.object({
  algorithm: z.literal("SHA-256"),
  challenge: z.string().regex(/^[0-9a-f]{64}$/),
  number: z.number().int().nonnegative(),
  salt: z.string().min(10),
  signature: z.string().regex(/^[0-9a-f]{64}$/),
});

const computeSha256Hex = (data: string): string =>
  createHash("sha256").update(data, "utf8").digest("hex");

const computeHmacHex = (key: string, data: string): string =>
  createHmac("sha256", key).update(data, "utf8").digest("hex");

export const createAltchaChallenge = (
  explicitHmacKey?: string,
  maxNumber = ALTCHA_MAX_NUMBER,
): AltchaChallenge => {
  const key = (explicitHmacKey ?? getServerEnv().ALTCHA_HMAC_KEY)?.trim();
  if (!key) {
    throw new AppError("ALTCHA_HMAC_KEY is missing", {
      status: 500,
      code: "ALTCHA_CONFIG_ERROR",
      publicDetail: "Verification configuration is incomplete.",
    });
  }

  const secretRandomNumber = randomInt(1, maxNumber + 1);
  const randomSaltToken = randomBytes(16).toString("hex");
  const expiresAtMs = Date.now() + ALTCHA_CHALLENGE_TTL_MS;
  const salt = `${randomSaltToken}?expires=${expiresAtMs}`;

  const challenge = computeSha256Hex(`${salt}${secretRandomNumber}`);
  const signature = computeHmacHex(key, challenge);

  return {
    algorithm: "SHA-256",
    challenge,
    maxnumber: maxNumber,
    salt,
    signature,
  };
};

const parseAndVerifyAltcha = (
  rawPayload: string | null | undefined,
  explicitHmacKey?: string,
): string | null => {
  if (!rawPayload) {
    return null;
  }

  let parsedJson: unknown;
  try {
    const jsonStr = Buffer.from(rawPayload, "base64").toString("utf8");
    parsedJson = JSON.parse(jsonStr) as unknown;
  } catch {
    return null;
  }

  const parsed = AltchaPayloadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return null;
  }

  const { challenge, number, salt, signature } = parsed.data;

  const expiresMatch = /\?expires=(\d+)$/.exec(salt);
  if (!expiresMatch?.[1]) {
    return null;
  }

  const expiresAtMs = Number(expiresMatch[1]);
  if (!Number.isFinite(expiresAtMs) || Date.now() > expiresAtMs) {
    return null;
  }

  const key = (explicitHmacKey ?? getServerEnv().ALTCHA_HMAC_KEY)?.trim();
  if (!key) {
    throw new AppError("ALTCHA_HMAC_KEY is missing", {
      status: 500,
      code: "ALTCHA_CONFIG_ERROR",
      publicDetail: "Verification configuration is incomplete.",
    });
  }

  const expectedSignature = computeHmacHex(key, challenge);
  const sigBuf = Buffer.from(signature, "hex");
  const expectedSigBuf = Buffer.from(expectedSignature, "hex");

  if (sigBuf.length !== expectedSigBuf.length || !timingSafeEqual(sigBuf, expectedSigBuf)) {
    return null;
  }

  const computedChallenge = computeSha256Hex(`${salt}${number}`);
  return computedChallenge === challenge ? challenge : null;
};

export const verifyAltchaSolution = (
  rawPayload: string | null | undefined,
  explicitHmacKey?: string,
): boolean => parseAndVerifyAltcha(rawPayload, explicitHmacKey) !== null;

export interface ConsumeAltchaOptions {
  readonly ttlSeconds?: number;
  readonly redisUrl?: string;
  readonly redisToken?: string;
  readonly fetchImpl?: typeof fetch;
}

export const consumeAltchaChallenge = async (
  challenge: string,
  options: ConsumeAltchaOptions = {},
): Promise<boolean> => {
  const { url: baseUrl, token } = resolveUpstashCredentials(options.redisUrl, options.redisToken);
  const fetchFn = options.fetchImpl ?? fetch;
  const ttlSeconds = options.ttlSeconds ?? Math.ceil(ALTCHA_CHALLENGE_TTL_MS / 1000);
  const key = `altcha:used:${challenge}`;

  let response: Response;
  try {
    response = await fetchFn(`${baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([["SET", key, "1", "EX", String(ttlSeconds), "NX"]]),
      signal: AbortSignal.timeout(5_000),
    });
  } catch (error) {
    throw new AppError("Failed to contact Upstash Redis for ALTCHA replay protection", {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
      cause: error,
    });
  }

  if (!response.ok) {
    throw new AppError(`Upstash Redis returned HTTP ${response.status}`, {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
    });
  }

  const parsed: unknown = await response.json();
  if (!Array.isArray(parsed) || parsed.length < 1) {
    throw new AppError("Unexpected Upstash Redis pipeline response", {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
    });
  }

  const entry = parsed[0] as { readonly result?: unknown; readonly error?: unknown } | undefined;
  if (entry?.error !== undefined) {
    throw new AppError("Upstash Redis SET NX command failed", {
      status: 503,
      code: "VERIFICATION_UNAVAILABLE",
      publicDetail: "Verification service temporarily unavailable.",
    });
  }

  return entry?.result === "OK";
};

export const verifyAndConsumeAltchaSolution = async (
  rawPayload: string | null | undefined,
  options: ConsumeAltchaOptions & { readonly explicitHmacKey?: string } = {},
): Promise<boolean> => {
  const challenge = parseAndVerifyAltcha(rawPayload, options.explicitHmacKey);
  if (challenge === null) {
    return false;
  }
  return consumeAltchaChallenge(challenge, options);
};
