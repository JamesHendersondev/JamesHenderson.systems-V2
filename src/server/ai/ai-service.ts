import type { z } from "zod";
import {
  applyOverloadLadder,
  type CooldownSnapshot,
  loadCooldownSnapshot,
  markKeyInvalidated,
  markModelDisabled,
  type RedisStoreOptions,
  recordHealthOutcome,
  setGroupCooldown,
} from "@/server/ai/cooldown-store";
import { parseModelJson } from "@/server/ai/json-cleaner";
import { loadGeminiKeys, loadOrderedModels, type ParsedGeminiKey } from "@/server/ai/key-config";
import { redactPii } from "@/server/ai/pii-redact";
import {
  callCloudflareWorkersAiFallback,
  callGeminiModel,
  type GeminiCaller,
  resolveWorkersAiFallbackModel,
  type WorkersAiFallbackCaller,
} from "@/server/ai/provider";
import { parseRateLimitError } from "@/server/ai/rate-limit";
import { logger } from "@/server/logger";

export const PER_ATTEMPT_TIMEOUT_MS = 8_000;
export const TOTAL_WALL_TIME_MS = 20_000;
const NETWORK_LOCK_MS = 60_000;
const HTTP2_LOCK_MS = 60_000;
const SAFETY_LOCK_MS = 10 * 60_000;
const MIN_SAFETY_REFUSAL_MODELS = 3;

export type AiFailureReason =
  | "NO_KEYS_CONFIGURED"
  | "NO_PAID_KEYS_AVAILABLE"
  | "ALL_KEYS_INVALID"
  | "ALL_CANDIDATES_EXHAUSTED"
  | "SAFETY"
  | "DEADLINE_EXCEEDED"
  | "INVALID_OUTPUT";

export type AiGenerationResult<T> =
  | {
      readonly success: true;
      readonly data: T;
      readonly provider: "gemini" | "workers-ai";
      readonly model: string;
      readonly group: string;
      readonly keyId?: string;
      readonly piiRedacted: boolean;
      readonly attempts: number;
    }
  | {
      readonly success: false;
      readonly reason: AiFailureReason;
      readonly attempts: number;
      readonly error?: string;
    };

export interface AiGenerateOptions<T> {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly schema?: z.ZodType<T>;
  readonly maxOutputTokens?: number;
  readonly temperature?: number;
  readonly allowUnredactedPaidOnly?: boolean;
  readonly enableWorkersAiFallback?: boolean;
  readonly preferredGroup?: string;
  readonly keysOverride?: readonly ParsedGeminiKey[];
  readonly liteModelsCsv?: string;
  readonly primaryModelsCsv?: string;
  readonly redisOptions?: RedisStoreOptions;
  readonly geminiCaller?: GeminiCaller;
  readonly workersAiCaller?: WorkersAiFallbackCaller;
  readonly nowFn?: () => number;
}

interface Candidate {
  readonly model: string;
  readonly key: ParsedGeminiKey;
  readonly modelPriority: number;
  readonly healthScore: number;
}

const getErrorText = (
  error: unknown,
): {
  readonly message: string;
  readonly name: string;
  readonly cause: string;
  readonly status: number;
} => {
  if (typeof error !== "object" || error === null) {
    return {
      message: String(error),
      name: "Error",
      cause: "",
      status: Number.NaN,
    };
  }
  const record = error as Record<string, unknown>;
  return {
    message: typeof record.message === "string" ? record.message : String(error),
    name: typeof record.name === "string" ? record.name : "Error",
    cause: record.cause !== undefined ? String(record.cause) : "",
    status: Number(record.status ?? record.statusCode ?? record.code),
  };
};

const isTimeoutOrNetworkError = (info: ReturnType<typeof getErrorText>): boolean =>
  info.name === "AbortError" ||
  info.name === "TimeoutError" ||
  /aborted|AbortError|TimeoutError|socket hang up|ECONNRESET|ETIMEDOUT|fetch failed/i.test(
    info.message,
  );

const isOverloadError = (info: ReturnType<typeof getErrorText>): boolean =>
  info.status === 503 ||
  info.status === 504 ||
  /503|504|UNAVAILABLE|overloaded|DEADLINE_EXCEEDED|Deadline expired/i.test(info.message);

const isHttp2ThrottleError = (info: ReturnType<typeof getErrorText>): boolean =>
  info.message.includes("NGHTTP2_ENHANCE_YOUR_CALM") ||
  info.message.includes("ERR_HTTP2_STREAM_ERROR") ||
  info.cause.includes("NGHTTP2_ENHANCE_YOUR_CALM") ||
  info.cause.includes("ERR_HTTP2_STREAM_ERROR");

const isNotFoundModelError = (info: ReturnType<typeof getErrorText>): boolean =>
  info.status === 404 || /404|NOT_FOUND|no longer available/i.test(info.message);

const isInvalidKeyError = (info: ReturnType<typeof getErrorText>): boolean =>
  info.status === 400 ||
  info.status === 401 ||
  info.status === 403 ||
  /API key|API_KEY_INVALID|PERMISSION_DENIED/i.test(info.message);

const isSafetyError = (info: ReturnType<typeof getErrorText>): boolean =>
  /SAFETY|safety/i.test(info.message);

const pickNextCandidate = (
  models: readonly string[],
  keys: readonly ParsedGeminiKey[],
  snapshot: CooldownSnapshot,
  attemptedPairs: ReadonlySet<string>,
  preferredGroup: string | undefined,
  nowMs: number,
): Candidate | null => {
  const candidates: Candidate[] = [];

  for (let modelPriority = 0; modelPriority < models.length; modelPriority++) {
    const model = models[modelPriority];
    if (model === undefined || snapshot.disabledModels.has(model)) {
      continue;
    }
    const globalExp = snapshot.globalCooldowns.get(model) ?? 0;
    if (globalExp > nowMs) {
      continue;
    }

    for (const key of keys) {
      if (snapshot.invalidKeyIds.has(key.keyId)) {
        continue;
      }
      const pair = `${key.group}:${model}`;
      if (attemptedPairs.has(pair)) {
        continue;
      }
      const groupExp = snapshot.groupCooldowns.get(pair) ?? 0;
      if (groupExp > nowMs) {
        continue;
      }
      candidates.push({
        model,
        key,
        modelPriority,
        healthScore: snapshot.healthScores.get(pair) ?? 1.0,
      });
    }
  }

  if (candidates.length === 0) {
    return null;
  }

  candidates.sort((a, b) => {
    if (a.modelPriority !== b.modelPriority) {
      return a.modelPriority - b.modelPriority;
    }
    if (preferredGroup !== undefined) {
      const aPref = a.key.group === preferredGroup ? 1 : 0;
      const bPref = b.key.group === preferredGroup ? 1 : 0;
      if (aPref !== bPref) {
        return bPref - aPref;
      }
    }
    return b.healthScore - a.healthScore;
  });

  return candidates[0] ?? null;
};

const tryWorkersAiFallback = async <T>(
  options: AiGenerateOptions<T>,
  attempts: number,
): Promise<AiGenerationResult<T> | null> => {
  if (!options.enableWorkersAiFallback) {
    return null;
  }
  const fallbackModel = resolveWorkersAiFallbackModel();
  if (fallbackModel === null) {
    return null;
  }

  const fallbackCaller = options.workersAiCaller ?? callCloudflareWorkersAiFallback;
  const redactedSys = options.allowUnredactedPaidOnly
    ? options.systemPrompt
    : redactPii(options.systemPrompt).text;
  const redactedUser = options.allowUnredactedPaidOnly
    ? options.userPrompt
    : redactPii(options.userPrompt).text;

  const text = await fallbackCaller({
    model: fallbackModel,
    systemPrompt: redactedSys,
    userPrompt: redactedUser,
  });

  if (text === null) {
    return null;
  }

  if (options.schema !== undefined) {
    const parsed = parseModelJson(text, options.schema);
    if (!parsed.ok) {
      return {
        success: false,
        reason: "INVALID_OUTPUT",
        attempts: attempts + 1,
        error: parsed.error,
      };
    }
    return {
      success: true,
      data: parsed.data,
      provider: "workers-ai",
      model: fallbackModel,
      group: "CF-AI",
      piiRedacted: !options.allowUnredactedPaidOnly,
      attempts: attempts + 1,
    };
  }

  return {
    success: true,
    data: text as T,
    provider: "workers-ai",
    model: fallbackModel,
    group: "CF-AI",
    piiRedacted: !options.allowUnredactedPaidOnly,
    attempts: attempts + 1,
  };
};

export const generateWithRotation = async <T = string>(
  options: AiGenerateOptions<T>,
): Promise<AiGenerationResult<T>> => {
  const nowFn = options.nowFn ?? Date.now;
  const startMs = nowFn();
  const deadlineMs = startMs + TOTAL_WALL_TIME_MS;

  const allKeys = options.keysOverride ?? loadGeminiKeys();
  if (allKeys.length === 0) {
    const fallback = await tryWorkersAiFallback(options, 0);
    return fallback ?? { success: false, reason: "NO_KEYS_CONFIGURED", attempts: 0 };
  }

  const eligibleKeys = options.allowUnredactedPaidOnly
    ? allKeys.filter((entry) => entry.tier === "paid")
    : allKeys;

  if (eligibleKeys.length === 0) {
    return { success: false, reason: "NO_PAID_KEYS_AVAILABLE", attempts: 0 };
  }

  const { orderedModels } = loadOrderedModels({
    ...(options.liteModelsCsv !== undefined ? { liteCsv: options.liteModelsCsv } : {}),
    ...(options.primaryModelsCsv !== undefined ? { primaryCsv: options.primaryModelsCsv } : {}),
  });

  const groups = [...new Set(eligibleKeys.map((entry) => entry.group))];
  const keyIds = eligibleKeys.map((entry) => entry.keyId);
  const snapshot = await loadCooldownSnapshot(
    { groups, models: orderedModels, keyIds, nowMs: startMs },
    options.redisOptions,
  );

  const geminiCaller = options.geminiCaller ?? callGeminiModel;
  const attemptedPairs = new Set<string>();
  const safetyRefusalModels = new Set<string>();
  let attempts = 0;

  while (true) {
    const nowMs = nowFn();
    const remainingMs = deadlineMs - nowMs;
    if (remainingMs <= 250) {
      const fallback = await tryWorkersAiFallback(options, attempts);
      return fallback ?? { success: false, reason: "DEADLINE_EXCEEDED", attempts };
    }

    const validKeysRemain = eligibleKeys.some((entry) => !snapshot.invalidKeyIds.has(entry.keyId));
    if (!validKeysRemain) {
      const fallback = await tryWorkersAiFallback(options, attempts);
      return fallback ?? { success: false, reason: "ALL_KEYS_INVALID", attempts };
    }

    const candidate = pickNextCandidate(
      orderedModels,
      eligibleKeys,
      snapshot,
      attemptedPairs,
      options.preferredGroup,
      nowMs,
    );

    if (candidate === null) {
      const fallback = await tryWorkersAiFallback(options, attempts);
      return (
        fallback ?? {
          success: false,
          reason: "ALL_CANDIDATES_EXHAUSTED",
          attempts,
        }
      );
    }

    const { model, key } = candidate;
    const pair = `${key.group}:${model}`;
    attemptedPairs.add(pair);
    attempts += 1;

    const shouldRedact = key.tier === "free" && !options.allowUnredactedPaidOnly;
    const effectiveSystem = shouldRedact
      ? redactPii(options.systemPrompt).text
      : options.systemPrompt;
    const effectiveUser = shouldRedact ? redactPii(options.userPrompt).text : options.userPrompt;
    const attemptTimeoutMs = Math.min(PER_ATTEMPT_TIMEOUT_MS, remainingMs);

    try {
      const output = await geminiCaller({
        model,
        apiKey: key.key,
        systemPrompt: effectiveSystem,
        userPrompt: effectiveUser,
        timeoutMs: attemptTimeoutMs,
        jsonMode: options.schema !== undefined,
        ...(options.maxOutputTokens !== undefined
          ? { maxOutputTokens: options.maxOutputTokens }
          : {}),
        ...(options.temperature !== undefined ? { temperature: options.temperature } : {}),
      });

      if (output.safetyBlocked) {
        safetyRefusalModels.add(model);
        await setGroupCooldown(
          key.group,
          model,
          SAFETY_LOCK_MS,
          "safety",
          snapshot,
          options.redisOptions,
          nowFn(),
        );
        logger.warn(
          { model, group: key.group, refusals: safetyRefusalModels.size },
          "Gemini safety refusal",
        );
        if (safetyRefusalModels.size >= MIN_SAFETY_REFUSAL_MODELS) {
          return { success: false, reason: "SAFETY", attempts };
        }
        continue;
      }

      if (options.schema !== undefined) {
        const parsed = parseModelJson(output.text, options.schema);
        if (!parsed.ok) {
          await recordHealthOutcome(key.group, model, "fail", snapshot, options.redisOptions);
          logger.warn(
            { model, group: key.group, parseError: parsed.error },
            "Gemini JSON validation failed",
          );
          continue;
        }
        await recordHealthOutcome(key.group, model, "success", snapshot, options.redisOptions);
        return {
          success: true,
          data: parsed.data,
          provider: "gemini",
          model,
          group: key.group,
          keyId: key.keyId,
          piiRedacted: shouldRedact,
          attempts,
        };
      }

      await recordHealthOutcome(key.group, model, "success", snapshot, options.redisOptions);
      return {
        success: true,
        data: output.text as T,
        provider: "gemini",
        model,
        group: key.group,
        keyId: key.keyId,
        piiRedacted: shouldRedact,
        attempts,
      };
    } catch (error) {
      const info = getErrorText(error);
      await recordHealthOutcome(key.group, model, "fail", snapshot, options.redisOptions);
      logger.warn(
        {
          model,
          group: key.group,
          keyId: key.keyId,
          errorName: info.name,
          status: Number.isFinite(info.status) ? info.status : undefined,
        },
        "Gemini candidate failed; rotating",
      );

      if (isSafetyError(info)) {
        safetyRefusalModels.add(model);
        await setGroupCooldown(
          key.group,
          model,
          SAFETY_LOCK_MS,
          "safety",
          snapshot,
          options.redisOptions,
          nowFn(),
        );
        if (safetyRefusalModels.size >= MIN_SAFETY_REFUSAL_MODELS) {
          return { success: false, reason: "SAFETY", attempts };
        }
        continue;
      }

      if (isInvalidKeyError(info)) {
        await markKeyInvalidated(key.keyId, snapshot, options.redisOptions);
        continue;
      }

      if (isNotFoundModelError(info)) {
        await markModelDisabled(model, snapshot, options.redisOptions);
        continue;
      }

      if (isOverloadError(info)) {
        await applyOverloadLadder(key.group, model, snapshot, options.redisOptions, nowFn());
        continue;
      }

      const rateInfo = parseRateLimitError(error, new Date(nowFn()));
      if (rateInfo.isRateLimited) {
        const lockMs = rateInfo.retryAfterMs ?? 60_000;
        const type = rateInfo.limitType === "per_day" ? "daily" : "rpm";
        await setGroupCooldown(
          key.group,
          model,
          lockMs,
          type,
          snapshot,
          options.redisOptions,
          nowFn(),
        );
        continue;
      }

      if (isHttp2ThrottleError(info)) {
        await setGroupCooldown(
          key.group,
          model,
          HTTP2_LOCK_MS,
          "http2",
          snapshot,
          options.redisOptions,
          nowFn(),
        );
        continue;
      }

      if (isTimeoutOrNetworkError(info)) {
        await setGroupCooldown(
          key.group,
          model,
          NETWORK_LOCK_MS,
          "network",
          snapshot,
          options.redisOptions,
          nowFn(),
        );
      }
    }
  }
};
