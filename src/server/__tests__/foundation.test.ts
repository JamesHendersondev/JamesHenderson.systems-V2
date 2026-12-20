import { Writable } from "node:stream";
import { afterEach, describe, expect, it } from "vitest";
import {
  getServerEnv,
  parseServerEnv,
  resetServerEnvCache,
} from "@/server/env";
import {
  AppError,
  createProblemResponse,
  toProblemDetails,
} from "@/server/errors";
import { createLogger, logger, REDACT_PATHS } from "@/server/logger";

const buildValidProdEnv = (): NodeJS.ProcessEnv => ({
  NODE_ENV: "production",
  NEXT_PUBLIC_SITE_URL: "https://example.invalid",
  DATABASE_URL: "postgresql://example.invalid/portfolio",
  ADMIN_PASSKEY: "synthetic-passkey-value-for-unit-test",
  ADMIN_SESSION_SECRET: "synthetic-session-secret-0123456789abcdef",
  IP_HASH_PEPPER: "synthetic-pepper-value-0123456789abcdef",
  ALTCHA_HMAC_KEY: "synthetic-altcha-key-value-0123456789abcdef",
  UPSTASH_REDIS_REST_URL: "https://redis.example.invalid",
  UPSTASH_REDIS_REST_TOKEN: "synthetic-redis-token-value",
  TELEGRAM_BOT_TOKEN: "synthetic-telegram-bot-token",
  TELEGRAM_CHAT_ID: "synthetic-chat-id",
});

afterEach(() => {
  resetServerEnvCache();
});

describe("server/env", () => {
  it("allows empty secrets in test mode without injecting fallbacks", () => {
    const env = parseServerEnv({ NODE_ENV: "test" });
    expect(env.NODE_ENV).toBe("test");
    expect(env.ADMIN_PASSKEY).toBeUndefined();
    expect(env.ADMIN_SESSION_SECRET).toBeUndefined();
    expect(env.DATABASE_URL).toBeUndefined();
  });

  it("fails loudly in production listing missing variable names without secret values", () => {
    const canary = "canary-never-echo-this-passkey";
    let caughtMessage = "";
    try {
      parseServerEnv({ NODE_ENV: "production", ADMIN_PASSKEY: canary });
    } catch (error) {
      caughtMessage = error instanceof Error ? error.message : String(error);
    }

    expect(caughtMessage).toContain("DATABASE_URL");
    expect(caughtMessage).toContain("ADMIN_SESSION_SECRET");
    expect(caughtMessage).not.toContain(canary);
  });

  it("rejects http or localhost NEXT_PUBLIC_SITE_URL in production", () => {
    expect(() =>
      parseServerEnv({
        ...buildValidProdEnv(),
        NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
      }),
    ).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });

  it("rejects reusing ADMIN_PASSKEY as ADMIN_SESSION_SECRET", () => {
    const shared = "synthetic-shared-value-0123456789abcdef";
    expect(() =>
      parseServerEnv({
        ...buildValidProdEnv(),
        ADMIN_PASSKEY: shared,
        ADMIN_SESSION_SECRET: shared,
      }),
    ).toThrow(/ADMIN_SESSION_SECRET/);
  });

  it("parses valid production env and caches lazily via getServerEnv", () => {
    const valid = parseServerEnv(buildValidProdEnv());
    expect(valid.NEXT_PUBLIC_SITE_URL).toBe("https://example.invalid");
    const first = getServerEnv();
    const second = getServerEnv();
    expect(first).toBe(second);
  });
});

describe("server/errors", () => {
  it("maps AppError 4xx with validation fields to RFC 9457 Problem Details", () => {
    const err = new AppError("Input invalid", {
      status: 422,
      code: "VALIDATION_ERROR",
      publicDetail: "One or more fields are invalid.",
      fields: { email: "Enter a valid email address." },
    });

    const problem = toProblemDetails(err, {
      instance: "/api/contact",
      requestId: "req-123",
      nodeEnv: "production",
    });

    expect(problem).toEqual({
      type: "about:blank",
      title: "Unprocessable Entity",
      status: 422,
      detail: "One or more fields are invalid.",
      code: "VALIDATION_ERROR",
      instance: "/api/contact",
      requestId: "req-123",
      fields: { email: "Enter a valid email address." },
    });
  });

  it("redacts 5xx AppError details in production", () => {
    const err = new AppError("db connection string leaked", {
      status: 500,
      code: "DB_ERROR",
      publicDetail: "secret db detail",
    });
    const problem = toProblemDetails(err, { nodeEnv: "production" });
    expect(problem.status).toBe(500);
    expect(problem.detail).toBe("An unexpected internal error occurred.");
    expect(problem.detail).not.toContain("secret");
  });

  it("returns HTTP 500 (never 400) for unexpected errors", async () => {
    const response = createProblemResponse(new Error("boom-internal"), {
      nodeEnv: "production",
    });
    expect(response.status).toBe(500);
    expect(response.headers.get("content-type")).toBe(
      "application/problem+json; charset=utf-8",
    );
    expect(response.headers.get("cache-control")).toBe("no-store");
    const body = (await response.json()) as { code: string; detail: string };
    expect(body.code).toBe("INTERNAL_ERROR");
    expect(body.detail).not.toContain("boom-internal");
  });
});

describe("server/logger", () => {
  it("redacts nested headers and env secrets in real JSON output", () => {
    const lines: string[] = [];
    const sink = new Writable({
      write: (chunk, _encoding, callback) => {
        const text = Buffer.isBuffer(chunk)
          ? chunk.toString("utf8")
          : String(chunk);
        lines.push(text);
        callback();
      },
    });

    const authCanary = "canary-auth-value-not-a-secret";
    const cookieCanary = "canary-cookie-value-not-a-secret";
    const apiKeyCanary = "canary-api-key-value-not-a-secret";
    const dbCanary = "canary-db-url-value-not-a-secret";
    const sessionCanary = "canary-session-secret-not-a-secret";
    const passkeyCanary = "canary-passkey-value-not-a-secret";

    const testLogger = createLogger({
      destination: sink,
      level: "info",
      nodeEnv: "production",
    });
    testLogger.info(
      {
        headers: { "x-api-key": apiKeyCanary },
        req: { headers: { authorization: authCanary, cookie: cookieCanary } },
        env: {
          DATABASE_URL: dbCanary,
          ADMIN_SESSION_SECRET: sessionCanary,
          ADMIN_PASSKEY: passkeyCanary,
        },
      },
      "request audit",
    );

    const output = lines.join("");
    expect(output).toContain("[REDACTED]");
    expect(output).not.toContain(authCanary);
    expect(output).not.toContain(cookieCanary);
    expect(output).not.toContain(apiKeyCanary);
    expect(output).not.toContain(dbCanary);
    expect(output).not.toContain(sessionCanary);
    expect(output).not.toContain(passkeyCanary);
    expect(REDACT_PATHS).toContain("req.headers.cookie");
    expect(logger.bindings()).toEqual({ service: "jameshenderson-systems-v2" });
  });
});
