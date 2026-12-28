import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

const DEFAULT_REDIS_TIMEOUT_MS = 5_000;

export interface RateLimitOptions {
  readonly key: string;
  readonly limit: number;
  readonly windowSeconds: number;
  readonly redisUrl?: string;
  readonly redisToken?: string;
  readonly fetchImpl?: typeof fetch;
}

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly limit: number;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

interface UpstashPipelineEntry {
  readonly result?: unknown;
  readonly error?: unknown;
}

interface ResolvedUpstashCredentials {
  readonly url: string;
  readonly token: string;
}

export const resolveUpstashCredentials = (
  explicitUrl?: string,
  explicitToken?: string,
): ResolvedUpstashCredentials => {
  const env = explicitUrl === undefined || explicitToken === undefined ? getServerEnv() : null;
  let rawUrl = (explicitUrl ?? env?.UPSTASH_REDIS_REST_URL)?.trim() ?? "";
  let token = (explicitToken ?? env?.UPSTASH_REDIS_REST_TOKEN)?.trim() ?? "";

  // Auto-recover if a TCP connection string (redis:// or rediss://) was configured instead of the REST URL
  if (rawUrl.startsWith("redis://") || rawUrl.startsWith("rediss://")) {
    try {
      const parsed = new URL(rawUrl);
      rawUrl = `https://${parsed.hostname}`;
      if (!token && parsed.password) {
        token = decodeURIComponent(parsed.password);
      }
    } catch {
      // Fall through to error below
    }
  }

  const url = rawUrl.replace(/\/+$/, "");

  if (!url || !token) {
    throw new AppError("Upstash Redis rate-limiter credentials are missing", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  if (!url.startsWith("https://") && !url.startsWith("http://")) {
    throw new AppError(
      "UPSTASH_REDIS_REST_URL must start with https:// (copy from Upstash Console -> REST API tab, not the TCP redis:// string)",
      {
        status: 503,
        code: "RATE_LIMIT_CONFIG_ERROR",
        publicDetail: "Rate limiting configuration is invalid.",
      },
    );
  }

  return { url, token };
};

export const checkRateLimit = async (options: RateLimitOptions): Promise<RateLimitResult> => {
  const { url: baseUrl, token } = resolveUpstashCredentials(options.redisUrl, options.redisToken);
  const fetchFn = options.fetchImpl ?? fetch;
  let response: Response;

  try {
    response = await fetchFn(`${baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", options.key],
        ["EXPIRE", options.key, String(options.windowSeconds), "NX"],
        ["TTL", options.key],
      ]),
      signal: AbortSignal.timeout(DEFAULT_REDIS_TIMEOUT_MS),
    });
  } catch (error) {
    throw new AppError("Failed to contact Upstash Redis rate limiter", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
      cause: error,
    });
  }

  if (!response.ok) {
    throw new AppError(`Upstash Redis returned HTTP ${response.status}`, {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  const parsed: unknown = await response.json();
  if (!Array.isArray(parsed) || parsed.length < 3) {
    throw new AppError("Unexpected Upstash Redis pipeline response", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  const incrEntry = parsed[0] as UpstashPipelineEntry | undefined;
  const ttlEntry = parsed[2] as UpstashPipelineEntry | undefined;
  const count = typeof incrEntry?.result === "number" ? incrEntry.result : Number.NaN;
  const ttl =
    typeof ttlEntry?.result === "number" && ttlEntry.result > 0
      ? ttlEntry.result
      : options.windowSeconds;

  if (!Number.isFinite(count) || incrEntry?.error !== undefined) {
    throw new AppError("Upstash Redis INCR command failed", {
      status: 503,
      code: "RATE_LIMIT_UNAVAILABLE",
      publicDetail: "Service temporarily unavailable.",
    });
  }

  return {
    allowed: count <= options.limit,
    limit: options.limit,
    remaining: Math.max(options.limit - count, 0),
    retryAfterSeconds: ttl,
  };
};
