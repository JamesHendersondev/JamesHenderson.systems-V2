import { createHash, randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createAltchaChallenge, verifyAltchaSolution } from "@/server/security/altcha";

const TEST_HMAC_KEY = "synthetic-altcha-test-key-0123456789abcdef";

describe("server/security/altcha", () => {
  it("generates a challenge, solves it, and verifies successfully", () => {
    const challenge = createAltchaChallenge(TEST_HMAC_KEY, 1000);
    expect(challenge.algorithm).toBe("SHA-256");
    expect(challenge.challenge).toHaveLength(64);
    expect(challenge.signature).toHaveLength(64);

    let solvedNumber = -1;
    for (let i = 0; i <= challenge.maxnumber; i++) {
      const hash = createHash("sha256").update(`${challenge.salt}${i}`).digest("hex");
      if (hash === challenge.challenge) {
        solvedNumber = i;
        break;
      }
    }

    expect(solvedNumber).toBeGreaterThan(-1);

    const payload = {
      algorithm: challenge.algorithm,
      challenge: challenge.challenge,
      number: solvedNumber,
      salt: challenge.salt,
      signature: challenge.signature,
    };

    const token = Buffer.from(JSON.stringify(payload)).toString("base64");
    expect(verifyAltchaSolution(token, TEST_HMAC_KEY)).toBe(true);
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
