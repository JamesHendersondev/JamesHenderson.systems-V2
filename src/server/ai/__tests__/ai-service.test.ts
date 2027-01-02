import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { generateWithRotation, TOTAL_WALL_TIME_MS } from "@/server/ai/ai-service";
import { computeKeyId, type ParsedGeminiKey } from "@/server/ai/key-config";
import type { GeminiCaller, WorkersAiFallbackCaller } from "@/server/ai/provider";
import { resetServerEnvCache } from "@/server/env";

const KEY_FREE_1: ParsedGeminiKey = {
  group: "G1",
  key: "AIzaSyntheticFreeKeyOne000000111",
  tier: "free",
  keyId: computeKeyId("AIzaSyntheticFreeKeyOne000000111"),
};

const KEY_FREE_2: ParsedGeminiKey = {
  group: "G2",
  key: "AIzaSyntheticFreeKeyTwo000000222",
  tier: "free",
  keyId: computeKeyId("AIzaSyntheticFreeKeyTwo000000222"),
};

const redisFetchMock = vi.fn<typeof fetch>(async () => Response.json([{ result: null }]));

beforeEach(() => {
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.invalid");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "synthetic-redis-token");
  vi.stubEnv("AI_WORKERS_FALLBACK_MODEL", "");
  resetServerEnvCache();
  redisFetchMock.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  resetServerEnvCache();
});

describe("server/ai/ai-service", () => {
  it("tries Lite models first, scrubs PII on free keys, and parses fenced Zod JSON", async () => {
    const calledModels: string[] = [];
    let seenPrompt = "";

    const geminiCaller = vi.fn<GeminiCaller>(async (input) => {
      calledModels.push(input.model);
      seenPrompt = input.userPrompt;
      if (input.model === "gemini-3.5-flash-lite") {
        throw Object.assign(new Error("RESOURCE_EXHAUSTED"), { status: 429 });
      }
      return {
        text: 'Here you go:\n```json\n{"answer":"ok"}\n```',
        safetyBlocked: false,
      };
    });

    const result = await generateWithRotation({
      systemPrompt: "Respond strictly in JSON.",
      userPrompt: "Help jane@example.com with API design.",
      schema: z.object({ answer: z.string() }),
      keysOverride: [KEY_FREE_1],
      liteModelsCsv: "gemini-3.5-flash-lite",
      primaryModelsCsv: "gemini-3.6-flash",
      geminiCaller,
      redisOptions: {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: redisFetchMock,
      },
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({ answer: "ok" });
      expect(result.model).toBe("gemini-3.6-flash");
      expect(result.piiRedacted).toBe(true);
    }
    expect(calledModels).toEqual(["gemini-3.5-flash-lite", "gemini-3.6-flash"]);
    expect(seenPrompt).not.toContain("jane@example.com");
    expect(seenPrompt).toContain("[REDACTED_EMAIL]");
  });

  it("refuses free-tier keys when allowUnredactedPaidOnly is true", async () => {
    const geminiCaller = vi.fn<GeminiCaller>();
    const result = await generateWithRotation({
      systemPrompt: "Admin summary",
      userPrompt: "Private lead email@example.com",
      keysOverride: [KEY_FREE_1],
      allowUnredactedPaidOnly: true,
      geminiCaller,
      redisOptions: {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: redisFetchMock,
      },
    });

    expect(result).toEqual({
      success: false,
      reason: "NO_PAID_KEYS_AVAILABLE",
      attempts: 0,
    });
    expect(geminiCaller).not.toHaveBeenCalled();
  });

  it("halts with SAFETY only after 3 distinct models refuse", async () => {
    const geminiCaller = vi.fn<GeminiCaller>(async () => ({
      text: "",
      safetyBlocked: true,
    }));

    const result = await generateWithRotation({
      systemPrompt: "System",
      userPrompt: "Test safety",
      keysOverride: [KEY_FREE_1],
      liteModelsCsv: "gemini-3.5-flash-lite,gemini-flash-lite-latest,gemini-3.1-flash-lite",
      primaryModelsCsv: "gemini-3.6-flash",
      geminiCaller,
      redisOptions: {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: redisFetchMock,
      },
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.reason).toBe("SAFETY");
      expect(result.attempts).toBe(3);
    }
  });

  it("rotates across 503, 404, HTTP/2, network errors, and invalid keys", async () => {
    const calls: string[] = [];
    const geminiCaller = vi.fn<GeminiCaller>(async (input) => {
      calls.push(`${input.apiKey === KEY_FREE_1.key ? "G1" : "G2"}:${input.model}`);
      if (input.apiKey === KEY_FREE_1.key && input.model === "gemini-3.5-flash-lite") {
        throw Object.assign(new Error("Invalid API key"), { status: 401 });
      }
      if (input.model === "gemini-3.5-flash-lite") {
        throw Object.assign(new Error("503 UNAVAILABLE overloaded"), {
          status: 503,
        });
      }
      if (input.model === "gemini-flash-lite-latest") {
        throw Object.assign(new Error("404 NOT_FOUND"), { status: 404 });
      }
      if (input.model === "gemini-3.1-flash-lite") {
        throw new Error("NGHTTP2_ENHANCE_YOUR_CALM");
      }
      return { text: "Recovered cleanly", safetyBlocked: false };
    });

    const result = await generateWithRotation({
      systemPrompt: "Sys",
      userPrompt: "Hi",
      keysOverride: [KEY_FREE_1, KEY_FREE_2],
      liteModelsCsv: "gemini-3.5-flash-lite,gemini-flash-lite-latest,gemini-3.1-flash-lite",
      primaryModelsCsv: "gemini-3.6-flash",
      geminiCaller,
      redisOptions: {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: redisFetchMock,
      },
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.group).toBe("G2");
      expect(result.model).toBe("gemini-3.6-flash");
    }
    expect(calls.length).toBe(5);
  });

  it("stops with DEADLINE_EXCEEDED once the 20s wall-time budget expires", async () => {
    let clock = 1_000_000;
    const geminiCaller = vi.fn<GeminiCaller>(async () => {
      clock += TOTAL_WALL_TIME_MS + 1000;
      throw new Error("fetch failed");
    });

    const result = await generateWithRotation({
      systemPrompt: "Sys",
      userPrompt: "Hi",
      keysOverride: [KEY_FREE_1],
      liteModelsCsv: "gemini-3.5-flash-lite,gemini-flash-lite-latest",
      primaryModelsCsv: "gemini-3.6-flash",
      geminiCaller,
      nowFn: () => clock,
      redisOptions: {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: redisFetchMock,
      },
    });

    expect(result).toEqual({
      success: false,
      reason: "DEADLINE_EXCEEDED",
      attempts: 1,
    });
  });

  it("invokes optional fallback strictly after Gemini exhaustion when model env is configured", async () => {
    vi.stubEnv("AI_WORKERS_FALLBACK_MODEL", "@cf/example/fallback-model");
    resetServerEnvCache();

    const geminiCaller = vi.fn<GeminiCaller>(async () => {
      throw Object.assign(new Error("RESOURCE_EXHAUSTED"), { status: 429 });
    });
    const workersAiCaller = vi.fn<WorkersAiFallbackCaller>(async () => "Fallback reply");

    const result = await generateWithRotation({
      systemPrompt: "Sys",
      userPrompt: "Hi",
      keysOverride: [KEY_FREE_1],
      liteModelsCsv: "gemini-3.5-flash-lite",
      primaryModelsCsv: "",
      enableWorkersAiFallback: true,
      geminiCaller,
      workersAiCaller,
      redisOptions: {
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: redisFetchMock,
      },
    });

    expect(workersAiCaller).toHaveBeenCalledTimes(1);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.provider).toBe("workers-ai");
      expect(result.model).toBe("@cf/example/fallback-model");
    }
  });
});
