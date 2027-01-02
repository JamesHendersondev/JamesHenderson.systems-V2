import { afterEach, describe, expect, it } from "vitest";
import {
  computeKeyId,
  DEFAULT_LITE_MODELS,
  DEFAULT_PRIMARY_MODELS,
  isStandardFreeGeminiModel,
  loadGeminiKeys,
  loadOrderedModels,
} from "@/server/ai/key-config";
import { redactPii } from "@/server/ai/pii-redact";
import { parseServerEnv, resetServerEnvCache } from "@/server/env";

afterEach(() => {
  resetServerEnvCache();
});

describe("server/ai/key-config", () => {
  it("parses grouped keys, deduplicates duplicates, and hashes keyId without leaking raw keys", () => {
    const rawKey1 = "AIzaSyntheticFirstKeyValue000111222";
    const rawKey2 = "AIzaSyntheticSecondKeyValue333444555";
    const json = JSON.stringify([
      { group: 1, key: rawKey1, tier: "free" },
      { group: "g2", key: rawKey2, tier: "paid" },
      { group: 1, key: rawKey1, tier: "free" },
    ]);

    const keys = loadGeminiKeys(json);
    expect(keys).toHaveLength(2);
    expect(keys[0]?.group).toBe("G1");
    expect(keys[0]?.tier).toBe("free");
    expect(keys[1]?.group).toBe("G2");
    expect(keys[1]?.tier).toBe("paid");

    const id1 = computeKeyId(rawKey1);
    expect(id1).toHaveLength(16);
    expect(id1).not.toContain(rawKey1.slice(0, 6));
    expect(id1).not.toContain(rawKey1.slice(-6));
  });

  it("fails closed on malformed GEMINI_API_KEYS_JSON without echoing secret values", () => {
    const canary = "AIzaCanaryNeverEchoSecretKey999";
    let envError = "";
    try {
      parseServerEnv({
        NODE_ENV: "test",
        GEMINI_API_KEYS_JSON: `[{"key":"${canary}"`,
      });
    } catch (error) {
      envError = error instanceof Error ? error.message : String(error);
    }
    expect(envError).toContain("GEMINI_API_KEYS_JSON");
    expect(envError).not.toContain(canary);
  });

  it("orders Lite models before Primary Flash backups and blocks banned models", () => {
    const { liteModels, primaryModels, orderedModels } = loadOrderedModels({
      liteCsv: "",
      primaryCsv: "",
    });
    expect(liteModels).toEqual([...DEFAULT_LITE_MODELS]);
    expect(primaryModels).toEqual([...DEFAULT_PRIMARY_MODELS]);
    expect(orderedModels.slice(0, DEFAULT_LITE_MODELS.length)).toEqual([...DEFAULT_LITE_MODELS]);

    expect(isStandardFreeGeminiModel("gemini-3.5-flash-lite")).toBe(true);
    expect(isStandardFreeGeminiModel("gemini-flash-latest")).toBe(true);
    expect(isStandardFreeGeminiModel("gemini-2.5-flash-lite")).toBe(false);
    expect(isStandardFreeGeminiModel("gemini-2.5-flash-tts")).toBe(false);
    expect(isStandardFreeGeminiModel("gemini-2.5-pro")).toBe(false);
    expect(isStandardFreeGeminiModel("gemini-omni-1")).toBe(false);
    expect(isStandardFreeGeminiModel("gemma-3-27b")).toBe(false);
    expect(isStandardFreeGeminiModel("text-embedding-004")).toBe(false);
  });
});

describe("server/ai/pii-redact", () => {
  it("redacts emails, phones, Bearer tokens, and API keys while keeping ISO dates and tech terms", () => {
    const sample = [
      "Contact me at jane.doe@example.com or +94 77 123 4567.",
      "Header: Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.synthetic",
      "Keys: sk-syntheticSecretKey123456789 and AIzaSySyntheticGoogleKey1234567890",
      "Deploy date 2027-01-02 using PostgreSQL 16 and Drizzle ORM.",
    ].join(" ");

    const result = redactPii(sample);
    expect(result.count).toBeGreaterThanOrEqual(5);
    expect(result.text).not.toContain("jane.doe@example.com");
    expect(result.text).not.toContain("123 4567");
    expect(result.text).not.toContain("eyJhbGciOiJIUzI1NiJ9");
    expect(result.text).not.toContain("sk-syntheticSecretKey");
    expect(result.text).not.toContain("AIzaSySyntheticGoogleKey");
    expect(result.text).toContain("2027-01-02");
    expect(result.text).toContain("PostgreSQL 16");
    expect(result.text).toContain("Drizzle ORM");
  });
});
