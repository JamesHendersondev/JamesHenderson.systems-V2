import { createHash, randomBytes } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import {
  consumeAltchaChallenge,
  createAltchaChallenge,
  verifyAltchaSolution,
  verifyAndConsumeAltchaSolution,
} from "@/server/security/altcha";

const TEST_HMAC_KEY = "synthetic-altcha-test-key-0123456789abcdef";

const solveTestChallenge = (challenge: ReturnType<typeof createAltchaChallenge>): string => {
  let solvedNumber = -1;
  for (let i = 0; i <= challenge.maxnumber; i++) {
    const hash = createHash("sha256").update(`${challenge.salt}${i}`).digest("hex");
    if (hash === challenge.challenge) {
      solvedNumber = i;
      break;
    }
  }
  expect(solvedNumber).toBeGreaterThan(-1);
  return Buffer.from(
    JSON.stringify({
      algorithm: challenge.algorithm,
      challenge: challenge.challenge,
      number: solvedNumber,
      salt: challenge.salt,
      signature: challenge.signature,
    }),
  ).toString("base64");
};

describe("server/security/altcha", () => {
  it("generates a challenge, solves it, and verifies successfully", () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 1000);
    expect(challenge.algorithm).toBe("SHA-256");
    expect(challenge.challenge).toHaveLength(64);
    expect(challenge.signature).toHaveLength(64);

    const token = solveTestChallenge(challenge);
    expect(verifyAltchaSolution(token, TEST_HMAC_KEY)).toBe(true);
  });

  it("burns solved challenges atomically in Redis and rejects replays or outages", async () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 1000);
    const token = solveTestChallenge(challenge);

    const firstFetch = vi.fn<typeof fetch>(async () => Response.json([{ result: "OK" }]));
    await expect(
      verifyAndConsumeAltchaSolution(token, {
        explicitHmacKey: TEST_HMAC_KEY,
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: firstFetch,
      }),
    ).resolves.toBe(true);

    const replayFetch = vi.fn<typeof fetch>(async () => Response.json([{ result: null }]));
    await expect(
      verifyAndConsumeAltchaSolution(token, {
        explicitHmacKey: TEST_HMAC_KEY,
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: replayFetch,
      }),
    ).resolves.toBe(false);

    const downFetch = vi.fn<typeof fetch>(async () => {
      throw new Error("network down");
    });
    await expect(
      consumeAltchaChallenge(challenge.challenge, {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: downFetch,
      }),
    ).rejects.toMatchObject({ status: 503 });
  });

  it("rejects wrong numbers, expired challenges, and tampered signatures", () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 100);

    const wrongNumberPayload = Buffer.from(
      JSON.stringify({
        algorithm: "SHA-256",
        challenge: challenge.challenge,
        number: 99999,
        salt: challenge.salt,
        signature: challenge.signature,
      }),
    ).toString("base64");
    expect(verifyAltchaSolution(wrongNumberPayload, TEST_HMAC_KEY)).toBe(false);

    const expiredPayload = Buffer.from(
      JSON.stringify({
        algorithm: "SHA-256",
        challenge: challenge.challenge,
        number: 1,
        salt: `${randomBytes(16).toString("hex")}?expires=${Date.now() - 5000}`,
        signature: challenge.signature,
      }),
    ).toString("base64");
    expect(verifyAltchaSolution(expiredPayload, TEST_HMAC_KEY)).toBe(false);

    const tamperedSigPayload = Buffer.from(
      JSON.stringify({
        algorithm: "SHA-256",
        challenge: challenge.challenge,
        number: 1,
        salt: challenge.salt,
        signature: "a".repeat(64),
      }),
    ).toString("base64");
    expect(verifyAltchaSolution(tamperedSigPayload, TEST_HMAC_KEY)).toBe(false);
  });
});
