import { afterEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/server/env";
import { AppError } from "@/server/errors";
import { readJsonWithLimit } from "@/server/security/body-limit";
import { extractClientIp, hashClientSubnet, truncateIpToSubnet } from "@/server/security/ip-hash";
import { verifySameOrigin } from "@/server/security/origin-guard";
import { checkRateLimit } from "@/server/security/rate-limiter";
import {
  buildSessionClearCookie,
  buildSessionSetCookie,
  readSessionCookie,
  resolveAuthSecrets,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPasskey,
  verifySessionToken,
} from "@/server/security/session";

const TEST_PASSKEY = "synthetic-operator-passkey-value";
const TEST_SECRET = "synthetic-session-secret-0123456789abcdef";

afterEach(() => {
  vi.unstubAllEnvs();
  resetServerEnvCache();
});

describe("server/security/session", () => {
  it("fails closed when secrets are missing or reused", () => {
    expect(() => resolveAuthSecrets({ passkey: "", sessionSecret: TEST_SECRET })).toThrow(AppError);
    expect(() => resolveAuthSecrets({ passkey: TEST_SECRET, sessionSecret: TEST_SECRET })).toThrow(
      AppError,
    );
  });

  it("verifies passkeys, signs/verifies tokens, and rejects tampered or expired tokens", () => {
    expect(verifyPasskey(TEST_PASSKEY, TEST_PASSKEY, TEST_SECRET)).toBe(true);
    expect(verifyPasskey("wrong-passkey", TEST_PASSKEY, TEST_SECRET)).toBe(false);

    const { token, session } = signSessionToken(TEST_SECRET, 1_700_000_000);
    expect(verifySessionToken(token, TEST_SECRET, 1_700_000_100)?.jti).toBe(session.jti);
    expect(
      verifySessionToken(token, "different-secret-0123456789abcdef", 1_700_000_100),
    ).toBeNull();
    expect(verifySessionToken(`${token}x`, TEST_SECRET, 1_700_000_100)).toBeNull();
    expect(verifySessionToken("malformed-token", TEST_SECRET, 1_700_000_100)).toBeNull();
    expect(verifySessionToken(token, TEST_SECRET, 1_700_086_400)).toBeNull();

    const setCookie = buildSessionSetCookie(token);
    expect(setCookie).toContain(`${SESSION_COOKIE_NAME}=`);
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("SameSite=Strict");
    expect(setCookie).toContain("Secure");
    expect(readSessionCookie(`foo=bar; ${SESSION_COOKIE_NAME}=${token}`)).toBe(token);
    expect(buildSessionClearCookie()).toContain("Max-Age=0");
  });
});

describe("server/security/ip-hash", () => {
  it("truncates IPv4 /24 and IPv6 /48 subnets consistently", () => {
    expect(truncateIpToSubnet("203.0.113.42")).toBe("203.0.113.0/24");
    expect(truncateIpToSubnet("2001:db8:abcd:1234::5")).toBe("2001:0db8:abcd::/48");
    expect(truncateIpToSubnet("::ffff:203.0.113.99")).toBe("203.0.113.0/24");

    const req = new Request("https://example.invalid", {
      headers: { "x-forwarded-for": "198.51.100.10, 10.0.0.1" },
    });
    expect(extractClientIp(req)).toBe("198.51.100.10");

    const pepper = "synthetic-pepper-0123456789abcdef";
    const h1 = hashClientSubnet("203.0.113.10", pepper);
    const h2 = hashClientSubnet("203.0.113.200", pepper);
    const h3 = hashClientSubnet("203.0.114.10", pepper);
    expect(h1).toHaveLength(64);
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(() => hashClientSubnet("203.0.113.10", "")).toThrow(AppError);
  });
});

describe("server/security/origin-guard & body-limit", () => {
  it("enforces exact origin matching and rejects spoofed prefixes", () => {
    const okReq = new Request("https://example.invalid/api/admin/auth", {
      headers: { origin: "https://example.invalid" },
    });
    expect(() => verifySameOrigin(okReq, "https://example.invalid")).not.toThrow();

    const missingReq = new Request("https://example.invalid/api/admin/auth");
    expect(() => verifySameOrigin(missingReq, "https://example.invalid")).toThrow(AppError);

    const spoofReq = new Request("https://example.invalid/api/admin/auth", {
      headers: { origin: "https://example.invalid.evil.com" },
    });
    expect(() => verifySameOrigin(spoofReq, "https://example.invalid")).toThrow(AppError);
  });

  it("caps streamed JSON bodies and rejects invalid JSON", async () => {
    const okReq = new Request("https://example.invalid/api/vitals", {
      method: "POST",
      body: JSON.stringify({ ok: true }),
    });
    expect(await readJsonWithLimit(okReq, 1024)).toEqual({ ok: true });

    const bigReq = new Request("https://example.invalid/api/vitals", {
      method: "POST",
      body: "a".repeat(2048),
    });
    await expect(readJsonWithLimit(bigReq, 1024)).rejects.toMatchObject({
      status: 413,
    });

    const badJsonReq = new Request("https://example.invalid/api/vitals", {
      method: "POST",
      body: "{bad",
    });
    await expect(readJsonWithLimit(badJsonReq, 1024)).rejects.toMatchObject({
      status: 400,
    });
  });
});

describe("server/security/rate-limiter", () => {
  it("allows within limit, blocks over limit, and fails closed on Redis outage", async () => {
    const allowedFetch = vi.fn<typeof fetch>(async () =>
      Response.json([{ result: 2 }, { result: 1 }, { result: 55 }]),
    );
    const allowed = await checkRateLimit({
      key: "rl:test",
      limit: 5,
      windowSeconds: 60,
      redisUrl: "https://redis.example.invalid",
      redisToken: "synthetic-token",
      fetchImpl: allowedFetch,
    });
    expect(allowed.allowed).toBe(true);
    expect(allowed.remaining).toBe(3);

    const blockedFetch = vi.fn<typeof fetch>(async () =>
      Response.json([{ result: 6 }, { result: 0 }, { result: 42 }]),
    );
    const blocked = await checkRateLimit({
      key: "rl:test",
      limit: 5,
      windowSeconds: 60,
      redisUrl: "https://redis.example.invalid",
      redisToken: "synthetic-token",
      fetchImpl: blockedFetch,
    });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(42);

    const downFetch = vi.fn<typeof fetch>(async () => {
      throw new Error("network down");
    });
    await expect(
      checkRateLimit({
        key: "rl:test",
        limit: 5,
        windowSeconds: 60,
        redisUrl: "https://redis.example.invalid",
        redisToken: "synthetic-token",
        fetchImpl: downFetch,
      }),
    ).rejects.toMatchObject({ status: 503 });
  });
});
