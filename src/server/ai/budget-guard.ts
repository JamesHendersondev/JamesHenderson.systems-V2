import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";
import { resolveUpstashCredentials } from "@/server/security/rate-limiter";

const DEFAULT_GLOBAL_DAILY_CAP = 250;
const GLOBAL_TTL_SECONDS = 25 * 60 * 60;
const REDIS_TIMEOUT_MS = 5_000;

export interface AiBudgetOptions {
  readonly feature: string;
  readonly ipHash: string;
  readonly subnetLimit: number;
  readonly subnetWindowSeconds: number;
  readonly globalDailyCap?: number;
  readonly redisUrl?: string;
  readonly redisToken?: string;
  readonly fetchImpl?: typeof fetch;
  readonly now?: Date;
}

export interface AiBudgetResult {
  readonly allowed: boolean;
  readonly blockedBy?: "global" | "subnet";
  readonly globalRemaining: number;
  readonly subnetRemaining: number;
  readonly retryAfterSeconds: number;
}

interface PipelineEntry {
  readonly result?: unknown;
  readonly error?: unknown;
}

const resolveGlobalCap = (explicitCap?: number): number => {
  if (explicitCap !== undefined) {
    return explicitCap;
  }
  const raw = getServerEnv().AI_DAILY_GLOBAL_CAP;
  if (raw !== undefined) {
    const parsed = Number.parseInt(raw, 10);
    if (Number.isInteger(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return DEFAULT_GLOBAL_DAILY_CAP;
};

export const checkAiBudget = async (options: AiBudgetOptions): Promise<AiBudgetResult> => {
  const { url, token } = resolveUpstashCredentials(options.redisUrl, options.redisToken);
  const fetchFn = options.fetchImpl ?? fetch;
  const now = options.now ?? new Date();
  const dateKey = now.toISOString().slice(0, 10);
  const globalCap = resolveGlobalCap(options.globalDailyCap);

  const globalKey = `ai:budget:global:${dateKey}`;
  const subnetKey = `ai:budget:subnet:${options.feature}:${options.ipHash}:${dateKey}`;

  let response: Response;
  try {
    response = await fetchFn(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", globalKey],
        ["EXPIRE", globalKey, String(GLOBAL_TTL_SECONDS), "NX"],
        ["INCR", subnetKey],
        ["EXPIRE", subnetKey, String(options.subnetWindowSeconds), "NX"],
        ["TTL", subnetKey],
        ["TTL", globalKey],
      ]),
      signal: AbortSignal.timeout(REDIS_TIMEOUT_MS),
    });
  } catch (error) {
    throw new AppError("Failed to contact Upstash Redis for AI budget check", {
      status: 503,
      code: "AI_BUDGET_UNAVAILABLE",
      publicDetail: "AI service temporarily unavailable.",
      cause: error,
    });
  }

  if (!response.ok) {
    throw new AppError(`Upstash Redis returned HTTP ${response.status} during AI budget check`, {
      status: 503,
      code: "AI_BUDGET_UNAVAILABLE",
      publicDetail: "AI service temporarily unavailable.",
    });
  }

  const parsed: unknown = await response.json();
  if (!Array.isArray(parsed) || parsed.length < 6) {
    throw new AppError("Unexpected Upstash Redis pipeline response for AI budget check", {
      status: 503,
      code: "AI_BUDGET_UNAVAILABLE",
      publicDetail: "AI service temporarily unavailable.",
    });
  }

  const globalIncr = parsed[0] as PipelineEntry | undefined;
  const subnetIncr = parsed[2] as PipelineEntry | undefined;
  const subnetTtlEntry = parsed[4] as PipelineEntry | undefined;
  const globalTtlEntry = parsed[5] as PipelineEntry | undefined;

  const globalCount = typeof globalIncr?.result === "number" ? globalIncr.result : Number.NaN;
  const subnetCount = typeof subnetIncr?.result === "number" ? subnetIncr.result : Number.NaN;

  if (
    !Number.isFinite(globalCount) ||
    !Number.isFinite(subnetCount) ||
    globalIncr?.error !== undefined ||
    subnetIncr?.error !== undefined
  ) {
    throw new AppError("Upstash Redis AI budget counter failed", {
      status: 503,
      code: "AI_BUDGET_UNAVAILABLE",
      publicDetail: "AI service temporarily unavailable.",
    });
  }

  const globalTtl =
    typeof globalTtlEntry?.result === "number" && globalTtlEntry.result > 0
      ? globalTtlEntry.result
      : GLOBAL_TTL_SECONDS;
  const subnetTtl =
    typeof subnetTtlEntry?.result === "number" && subnetTtlEntry.result > 0
      ? subnetTtlEntry.result
      : options.subnetWindowSeconds;

  const globalRemaining = Math.max(0, globalCap - globalCount);
  const subnetRemaining = Math.max(0, options.subnetLimit - subnetCount);

  if (globalCount > globalCap) {
    return {
      allowed: false,
      blockedBy: "global",
      globalRemaining,
      subnetRemaining,
      retryAfterSeconds: globalTtl,
    };
  }

  if (subnetCount > options.subnetLimit) {
    return {
      allowed: false,
      blockedBy: "subnet",
      globalRemaining,
      subnetRemaining,
      retryAfterSeconds: subnetTtl,
    };
  }

  return {
    allowed: true,
    globalRemaining,
    subnetRemaining,
    retryAfterSeconds: 0,
  };
};
