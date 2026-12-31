import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetServerEnvCache } from "@/server/env";
import { SESSION_COOKIE_NAME, signSessionToken } from "@/server/security/session";

const mockRows = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Hannah Brooks",
    email: "hannah@example.com",
    message: "Interested in a Next.js and PostgreSQL build.",
    locale: "en",
    readAt: null,
    ipHash: "a".repeat(64),
    createdAt: new Date("2026-12-20T10:00:00.000Z"),
    expiresAt: new Date("2027-03-20T10:00:00.000Z"),
  },
];

const createDbClientMock = vi.fn(() => ({
  select: () => ({
    from: () => ({
      where: () => ({
        orderBy: () => ({
          limit: async () => mockRows,
        }),
      }),
    }),
  }),
  delete: () => ({
    where: async () => [],
  }),
}));

vi.mock("@/server/db/client", () => ({
  createDbClient: () => createDbClientMock(),
}));

import { DELETE as authDelete, GET as authGet, POST as authPost } from "@/app/api/admin/auth/route";
import { GET as leadsGet } from "@/app/api/admin/leads/route";
import { POST as vitalsPost } from "@/app/api/vitals/route";

const TEST_PASSKEY = "synthetic-passkey-value-for-api-test";
const TEST_SECRET = "synthetic-session-secret-0123456789abcdef";

const stubBaseEnv = () => {
  vi.stubEnv("NODE_ENV", "test");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.invalid");
  vi.stubEnv("ADMIN_PASSKEY", TEST_PASSKEY);
  vi.stubEnv("ADMIN_SESSION_SECRET", TEST_SECRET);
  vi.stubEnv("IP_HASH_PEPPER", "synthetic-pepper-0123456789abcdef");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.invalid");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "synthetic-redis-token");
};

beforeEach(() => {
  stubBaseEnv();
  createDbClientMock.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  resetServerEnvCache();
});

describe("/api/admin/auth", () => {
  it("fails closed with 500 when secrets are missing", async () => {
    vi.stubEnv("ADMIN_SESSION_SECRET", "");
    resetServerEnvCache();

    const res = await authGet(new Request("https://example.invalid/api/admin/auth"));
    expect(res.status).toBe(500);

    const postRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(postRes.status).toBe(500);
  });

  it("rejects cross-origin POST (403), bad passkey (401), lockout (429), and sets __Host- cookie (200)", async () => {
    const csrfRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://evil.example",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(csrfRes.status).toBe(403);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 900 }]),
    );
    const badRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: "wrong" }),
      }),
    );
    expect(badRes.status).toBe(401);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 6 }, { result: 0 }, { result: 600 }]),
    );
    const lockRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(lockRes.status).toBe(429);

    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json([{ result: 1 }, { result: 1 }, { result: 900 }]))
      .mockResolvedValueOnce(Response.json([{ result: "OK" }]));

    const okRes = await authPost(
      new Request("https://example.invalid/api/admin/auth", {
        method: "POST",
        headers: {
          origin: "https://example.invalid",
          "content-type": "application/json",
        },
        body: JSON.stringify({ passkey: TEST_PASSKEY }),
      }),
    );
    expect(okRes.status).toBe(200);
    expect(okRes.headers.get("set-cookie")).toContain(`${SESSION_COOKIE_NAME}=`);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json([{ result: 1 }]));
    const logoutRes = await authDelete(
      new Request("https://example.invalid/api/admin/auth", {
        method: "DELETE",
        headers: { origin: "https://example.invalid" },
      }),
    );
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.headers.get("set-cookie")).toContain("Max-Age=0");
  });
});

describe("/api/admin/leads", () => {
  it("returns 401 for missing or revoked jti before touching DB, and strips ipHash when active", async () => {
    const unauthRes = await leadsGet(new Request("https://example.invalid/api/admin/leads"));
    expect(unauthRes.status).toBe(401);
    expect(createDbClientMock).not.toHaveBeenCalled();

    const { token } = signSessionToken(TEST_SECRET);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json([{ result: null }]));
    const revokedRes = await leadsGet(
      new Request("https://example.invalid/api/admin/leads", {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${token}` },
      }),
    );
    expect(revokedRes.status).toBe(401);
    expect(createDbClientMock).not.toHaveBeenCalled();

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(Response.json([{ result: "1" }]));
    const okRes = await leadsGet(
      new Request("https://example.invalid/api/admin/leads", {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${token}` },
      }),
    );
    expect(okRes.status).toBe(200);
    expect(createDbClientMock).toHaveBeenCalledTimes(1);

    const body = (await okRes.json()) as {
      readonly leads: readonly Record<string, unknown>[];
      readonly total: number;
      readonly queryLatencyMs: number;
    };
    expect(body.total).toBe(1);
    expect(typeof body.queryLatencyMs).toBe("number");
    expect(body.leads[0] && "ipHash" in body.leads[0]).toBe(false);
  });
});

describe("/api/vitals", () => {
  it("enforces same-origin (403), malformed JSON (400), invalid payload (422), rate limits (429), and accepts valid metric (204)", async () => {
    const crossOrigin = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://evil.example" },
        body: JSON.stringify({
          id: "v1",
          name: "LCP",
          value: 900,
          rating: "good",
          path: "/",
        }),
      }),
    );
    expect(crossOrigin.status).toBe(403);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 60 }]),
    );
    const badJson = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: "{oops",
      }),
    );
    expect(badJson.status).toBe(400);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 60 }]),
    );
    const invalidMetric = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: JSON.stringify({
          id: "v1",
          name: "CLS",
          value: -1,
          rating: "good",
          path: "/",
        }),
      }),
    );
    expect(invalidMetric.status).toBe(422);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 61 }, { result: 0 }, { result: 30 }]),
    );
    const rateLimited = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: JSON.stringify({
          id: "v1",
          name: "LCP",
          value: 900,
          rating: "good",
          path: "/",
        }),
      }),
    );
    expect(rateLimited.status).toBe(429);

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      Response.json([{ result: 1 }, { result: 1 }, { result: 60 }]),
    );
    const ok = await vitalsPost(
      new Request("https://example.invalid/api/vitals", {
        method: "POST",
        headers: { origin: "https://example.invalid" },
        body: JSON.stringify({
          id: "v4-1",
          name: "LCP",
          value: 980,
          rating: "good",
          path: "/work/axiom-auth",
        }),
      }),
    );
    expect(ok.status).toBe(204);
  });
});
