export interface RateLimitInfo {
  readonly isRateLimited: boolean;
  readonly limitType?: "per_minute" | "per_day";
  readonly retryAfterMs?: number;
  readonly retryAfterSeconds?: number;
  readonly resetAt?: Date;
  readonly reason?: string;
}

const MIN_RPM_LOCK_MS = 30_000;
const MAX_RPM_LOCK_MS = 180_000;
const DEFAULT_RPM_DELAY_SECONDS = 60;
const DAILY_DELAY_THRESHOLD_SECONDS = 3600;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const readHeaderRetryAfter = (err: Record<string, unknown>): number | null => {
  const responseObj = isRecord(err.response) ? err.response : undefined;
  const headersObj = err.headers ?? responseObj?.headers;
  if (headersObj === undefined || headersObj === null) {
    return null;
  }

  let rawHeader: string | null = null;
  if (headersObj instanceof Headers) {
    rawHeader = headersObj.get("retry-after");
  } else if (isRecord(headersObj)) {
    const lower = headersObj["retry-after"];
    const titled = headersObj["Retry-After"];
    if (typeof lower === "string") {
      rawHeader = lower;
    } else if (typeof titled === "string") {
      rawHeader = titled;
    }
  }

  if (rawHeader === null) {
    return null;
  }
  const parsed = Number.parseInt(rawHeader, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const parseGoogleDuration = (delay: unknown): number | null => {
  if (typeof delay === "string") {
    const match = /^(\d+(?:\.\d+)?)s?$/.exec(delay.trim());
    return match?.[1] !== undefined ? Number.parseFloat(match[1]) : null;
  }
  if (typeof delay === "number" && Number.isFinite(delay)) {
    return delay;
  }
  if (isRecord(delay)) {
    const seconds = Number(delay.seconds ?? 0);
    const nanos = Number(delay.nanos ?? 0);
    if (!Number.isFinite(seconds) || !Number.isFinite(nanos)) {
      return null;
    }
    return seconds + nanos / 1e9;
  }
  return null;
};

const extractRetryDelayFromError = (
  err: Record<string, unknown>,
  message: string,
): number | null => {
  const detailsCandidate = err.details ?? err.errorDetails;
  if (Array.isArray(detailsCandidate)) {
    for (const item of detailsCandidate) {
      if (!isRecord(item)) {
        continue;
      }
      if (String(item["@type"] ?? "").includes("RetryInfo") && item.retryDelay !== undefined) {
        const secs = parseGoogleDuration(item.retryDelay);
        if (secs !== null && secs > 0) {
          return secs;
        }
      }
    }
  }

  const m1 = /retryDelay["']?:\s*["']?(\d+(?:\.\d+)?)s/i.exec(message);
  if (m1?.[1] !== undefined) {
    return Number.parseFloat(m1[1]);
  }
  const m2 = /retryDelay["']?:\s*\{[^}]*["']seconds["']?:\s*["']?(\d+)["']?/i.exec(message);
  if (m2?.[1] !== undefined) {
    return Number.parseInt(m2[1], 10);
  }
  const m3 = /please retry after (\d+(?:\.\d+)?)s?/i.exec(message);
  if (m3?.[1] !== undefined) {
    return Number.parseFloat(m3[1]);
  }
  return null;
};

export const getMsUntilMidnightPacific = (
  now = new Date(),
): { readonly msUntilMidnight: number; readonly resetDate: Date } => {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour12: false,
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  });
  const parts = fmt.formatToParts(now);
  const h = Number.parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10) % 24;
  const m = Number.parseInt(parts.find((p) => p.type === "minute")?.value ?? "0", 10);
  const s = Number.parseInt(parts.find((p) => p.type === "second")?.value ?? "0", 10);
  const msElapsed = (h * 3600 + m * 60 + s) * 1000 + now.getMilliseconds();
  const msUntilMidnight = Math.max(0, 24 * 60 * 60 * 1000 - msElapsed);
  return {
    msUntilMidnight,
    resetDate: new Date(now.getTime() + msUntilMidnight),
  };
};

export const parseRateLimitError = (error: unknown, now = new Date()): RateLimitInfo => {
  if (!isRecord(error)) {
    return { isRateLimited: false };
  }

  const message = typeof error.message === "string" ? error.message : "";
  const status = Number(error.status ?? error.statusCode ?? error.code);
  const lower = message.toLowerCase();

  const is429 = status === 429;
  const isResourceExhausted =
    message.includes("RESOURCE_EXHAUSTED") ||
    message.includes("429") ||
    lower.includes("quota exceeded") ||
    lower.includes("rate limit");

  if (!is429 && !isResourceExhausted) {
    return { isRateLimited: false };
  }

  const saysDaily = /per[ _-]day|daily|requests per day|queries per day/i.test(message);
  const delaySeconds = readHeaderRetryAfter(error) ?? extractRetryDelayFromError(error, message);
  const looksDaily =
    saysDaily || (delaySeconds !== null && delaySeconds > DAILY_DELAY_THRESHOLD_SECONDS);

  if (looksDaily) {
    const calc =
      delaySeconds !== null && delaySeconds > 60
        ? {
            msUntilMidnight: Math.ceil(delaySeconds * 1000),
            resetDate: new Date(now.getTime() + Math.ceil(delaySeconds * 1000)),
          }
        : getMsUntilMidnightPacific(now);

    return {
      isRateLimited: true,
      limitType: "per_day",
      retryAfterMs: calc.msUntilMidnight,
      retryAfterSeconds: Math.ceil(calc.msUntilMidnight / 1000),
      resetAt: calc.resetDate,
      reason: `Daily quota exhausted. Resets ${calc.resetDate.toISOString()}.`,
    };
  }

  const rawSeconds = delaySeconds ?? DEFAULT_RPM_DELAY_SECONDS;
  const clampedMs = Math.min(
    MAX_RPM_LOCK_MS,
    Math.max(MIN_RPM_LOCK_MS, Math.ceil(rawSeconds * 1000)),
  );
  const resetAt = new Date(now.getTime() + clampedMs);
  return {
    isRateLimited: true,
    limitType: "per_minute",
    retryAfterMs: clampedMs,
    retryAfterSeconds: Math.ceil(clampedMs / 1000),
    resetAt,
    reason: `Per-minute rate limit. Retry after ${Math.ceil(clampedMs / 1000)}s.`,
  };
};
