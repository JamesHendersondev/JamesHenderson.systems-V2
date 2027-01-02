import { describe, expect, it, vi } from "vitest";
import { checkAiBudget } from "@/server/ai/budget-guard";
import {
  applyOverloadLadder,
  createEmptySnapshot,
  loadCooldownSnapshot,
  markKeyInvalidated,
  markModelDisabled,
  OVERLOAD_LADDER_MS,
  recordHealthOutcome,
} from "@/server/ai/cooldown-store";
import { getMsUntilMidnightPacific, parseRateLimitError } from "@/server/ai/rate-limit";

const REDIS_OPTS = {
  redisUrl: "https://redis.example.invalid",
  redisToken: "synthetic-redis-token",
};

describe("server/ai/rate-limit", () => {
  it("extracts Retry-After headers and clamps RPM cooldowns to 30s..180s", () => {
    const shortRes = parseRateLimitError({
      status: 429,
      headers: new Headers({ "retry-after": "5" }),
      message: "RESOURCE_EXHAUSTED",
    });
    expect(shortRes.isRateLimited).toBe(true);
    expect(shortRes.limitType).toBe("per_minute");
    expect(shortRes.retryAfterSeconds).toBe(30);

    const longRpm = parseRateLimitError({
      status: 429,
      headers: { "Retry-After": "900" },
      message: "Rate limit",
    });
    expect(longRpm.limitType).toBe("per_minute");
    expect(longRpm.retryAfterSeconds).toBe(180);
  });

  it("extracts RetryInfo proto details and classifies daily quotas", () => {
    const protoDaily = parseRateLimitError({
      status: 429,
      message: "Quota exceeded",
      details: [
        {
          "@type": "type.googleapis.com/google.rpc.RetryInfo",
          retryDelay: "7200s",
        },
      ],
    });
    expect(protoDaily.isRateLimited).toBe(true);
    expect(protoDaily.limitType).toBe("per_day");
    expect(protoDaily.retryAfterSeconds).toBe(7200);

    const keywordDaily = parseRateLimitError({
      status: 429,
      message: "Requests per day limit exceeded",
    });
    expect(keywordDaily.limitType).toBe("per_day");
    const pt = getMsUntilMidnightPacific();
    expect(pt.msUntilMidnight).toBeGreaterThan(0);
    expect(pt.msUntilMidnight).toBeLessThanOrEqual(24 * 60 * 60 * 1000);
  });

  it("ignores non-429 errors", () => {
    expect(parseRateLimitError({ status: 500, message: "Internal error" })).toEqual({
      isRateLimited: false,
    });
  });
});

describe("server/ai/cooldown-store", () => {
  it("escalates overload ladder 30m -> 60m -> 60m and persists key/model flags via Redis pipeline", async () => {
    const capturedCommands: unknown[] = [];
    const fetchMock = vi.fn<typeof fetch>(async (_url, init) => {
      capturedCommands.push(JSON.parse(String(init?.body)));
      return Response.json([{ result: "OK" }, { result: "OK" }, { result: "OK" }]);
    });

    const snapshot = createEmptySnapshot();
    const opts = { ...REDIS_OPTS, fetchImpl: fetchMock };
    const now = 1_700_000_000_000;

    const s1 = await applyOverloadLadder("G1", "gemini-3.5-flash-lite", snapshot, opts, now);
    const s2 = await applyOverloadLadder("G1", "gemini-3.5-flash-lite", snapshot, opts, now);
    const s3 = await applyOverloadLadder("G1", "gemini-3.5-flash-lite", snapshot, opts, now);
    const s4 = await applyOverloadLadder("G1", "gemini-3.5-flash-lite", snapshot, opts, now);

    expect(s1).toEqual({ step: 1, lockMs: OVERLOAD_LADDER_MS[0] });
    expect(s2).toEqual({ step: 2, lockMs: OVERLOAD_LADDER_MS[1] });
    expect(s3).toEqual({ step: 3, lockMs: OVERLOAD_LADDER_MS[2] });
    expect(s4).toEqual({ step: 3, lockMs: OVERLOAD_LADDER_MS[2] });

    await markKeyInvalidated("deadbeef12345678", snapshot, opts);
    await markModelDisabled("gemini-old-flash", snapshot, opts);
    await recordHealthOutcome("G1", "gemini-3.6-flash", "fail", snapshot, opts);

    expect(snapshot.invalidKeyIds.has("deadbeef12345678")).toBe(true);
    expect(snapshot.disabledModels.has("gemini-old-flash")).toBe(true);
    expect(snapshot.healthScores.get("G1:gemini-3.6-flash")).toBeLessThan(1.0);
    expect(capturedCommands.length).toBe(7);
  });

  it("loads cooldown snapshot in one Redis pipeline call", async () => {
    const now = 1_700_000_000_000;
    const futureVal = JSON.stringify({ expiresAt: now + 60_000, type: "rpm" });
    const fetchMock = vi.fn<typeof fetch>(async () =>
      Response.json([
        { result: null },
        { result: "1" },
        { result: "1" },
        { result: futureVal },
        { result: "2" },
        { result: JSON.stringify({ s: 3, f: 1 }) },
      ]),
    );

    const snapshot = await loadCooldownSnapshot(
      {
        groups: ["G1"],
        models: ["gemini-3.5-flash-lite"],
        keyIds: ["abc1234567890def"],
        nowMs: now,
      },
      { ...REDIS_OPTS, fetchImpl: fetchMock },
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(snapshot.disabledModels.has("gemini-3.5-flash-lite")).toBe(true);
    expect(snapshot.invalidKeyIds.has("abc1234567890def")).toBe(true);
    expect(snapshot.groupCooldowns.get("G1:gemini-3.5-flash-lite")).toBe(now + 60_000);
    expect(snapshot.overloadSteps.get("G1:gemini-3.5-flash-lite")).toBe(2);
    expect(snapshot.healthScores.get("G1:gemini-3.5-flash-lite")).toBe(0.75);
  });
});

describe("server/ai/budget-guard", () => {
  it("allows within caps, blocks global and subnet exhaustion, and fails closed 503 on outage", async () => {
    const okFetch = vi.fn<typeof fetch>(async () =>
      Response.json([
        { result: 1 },
        { result: 1 },
        { result: 1 },
        { result: 1 },
        { result: 3600 },
        { result: 90000 },
      ]),
    );
    const ok = await checkAiBudget({
      feature: "chat",
      ipHash: "a".repeat(64),
      subnetLimit: 20,
      subnetWindowSeconds: 600,
      globalDailyCap: 100,
      ...REDIS_OPTS,
      fetchImpl: okFetch,
    });
    expect(ok.allowed).toBe(true);

    const globalCapFetch = vi.fn<typeof fetch>(async () =>
      Response.json([
        { result: 101 },
        { result: 0 },
        { result: 1 },
        { result: 1 },
        { result: 300 },
        { result: 5000 },
      ]),
    );
    const globalBlocked = await checkAiBudget({
      feature: "chat",
      ipHash: "b".repeat(64),
      subnetLimit: 20,
      subnetWindowSeconds: 600,
      globalDailyCap: 100,
      ...REDIS_OPTS,
      fetchImpl: globalCapFetch,
    });
    expect(globalBlocked.allowed).toBe(false);
    expect(globalBlocked.blockedBy).toBe("global");

    const subnetCapFetch = vi.fn<typeof fetch>(async () =>
      Response.json([
        { result: 10 },
        { result: 0 },
        { result: 6 },
        { result: 0 },
        { result: 1800 },
        { result: 50000 },
      ]),
    );
    const subnetBlocked = await checkAiBudget({
      feature: "planner",
      ipHash: "c".repeat(64),
      subnetLimit: 5,
      subnetWindowSeconds: 3600,
      globalDailyCap: 100,
      ...REDIS_OPTS,
      fetchImpl: subnetCapFetch,
    });
    expect(subnetBlocked.allowed).toBe(false);
    expect(subnetBlocked.blockedBy).toBe("subnet");

    const downFetch = vi.fn<typeof fetch>(async () => {
      throw new Error("redis offline");
    });
    await expect(
      checkAiBudget({
        feature: "chat",
        ipHash: "d".repeat(64),
        subnetLimit: 20,
        subnetWindowSeconds: 600,
        globalDailyCap: 100,
        ...REDIS_OPTS,
        fetchImpl: downFetch,
      }),
    ).rejects.toMatchObject({ status: 503 });
  });
});
