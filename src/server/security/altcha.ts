import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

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

export type AltchaPayload = z.infer<typeof AltchaPayloadSchema>;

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

  const secretRandomNumber = Math.floor(Math.random() * maxNumber) + 1;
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

export const verifyAltchaSolution = (
  rawPayload: string | null | undefined,
  explicitHmacKey?: string,
): boolean => {
  if (!rawPayload) {
    return false;
  }

  let parsedJson: unknown;
  try {
    const jsonStr = Buffer.from(rawPayload, "base64").toString("utf8");
    parsedJson = JSON.parse(jsonStr) as unknown;
  } catch {
    return false;
  }

  const parsed = AltchaPayloadSchema.safeParse(parsedJson);
  if (!parsed.success) {
    return false;
  }

  const { challenge, number, salt, signature } = parsed.data;

  const expiresMatch = /\?expires=(\d+)$/.exec(salt);
  if (!expiresMatch?.[1]) {
    return false;
  }

  const expiresAtMs = Number(expiresMatch[1]);
  if (!Number.isFinite(expiresAtMs) || Date.now() > expiresAtMs) {
    return false;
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
    return false;
  }

  const computedChallenge = computeSha256Hex(`${salt}${number}`);
  return computedChallenge === challenge;
};
