import { logger } from "@/server/logger";
import { resolveUpstashCredentials } from "@/server/security/rate-limiter";

export type CooldownType = "daily" | "rpm" | "overload" | "http2" | "network" | "safety";

export interface CooldownSnapshot {
  readonly groupCooldowns: Map<string, number>;
  readonly globalCooldowns: Map<string, number>;
  readonly overloadSteps: Map<string, number>;
  readonly invalidKeyIds: Set<string>;
  readonly disabledModels: Set<string>;
  readonly healthScores: Map<string, number>;
}

export interface RedisStoreOptions {
  readonly redisUrl?: string;
  readonly redisToken?: string;
  readonly fetchImpl?: typeof fetch;
}

interface UpstashPipelineResultItem {
  readonly result?: unknown;
  readonly error?: unknown;
}

interface StoredCooldownValue {
  readonly expiresAt: number;
  readonly type: CooldownType;
}

interface StoredHealthValue {
  readonly s: number;
  readonly f: number;
}

const REDIS_TIMEOUT_MS = 3_000;
const HEALTH_TTL_SECONDS = 5 * 60;
const OVERLOAD_STEP_TTL_SECONDS = 2 * 60 * 60;
export const KEY_INVALID_TTL_SECONDS = 7 * 24 * 60 * 60;
export const MODEL_DISABLED_TTL_SECONDS = 24 * 60 * 60;
export const OVERLOAD_LADDER_MS = [30 * 60_000, 60 * 60_000, 60 * 60_000] as const;

export const createEmptySnapshot = (): CooldownSnapshot => ({
  groupCooldowns: new Map<string, number>(),
  globalCooldowns: new Map<string, number>(),
  overloadSteps: new Map<string, number>(),
  invalidKeyIds: new Set<string>(),
  disabledModels: new Set<string>(),
  healthScores: new Map<string, number>(),
});

const groupCooldownKey = (group: string, model: string): string =>
  `ai:cooldown:group:${group}:${model}`;
const globalCooldownKey = (model: string): string => `ai:cooldown:global:${model}`;
const overloadStepKey = (group: string, model: string): string =>
  `ai:overload:step:${group}:${model}`;
const invalidKeyRedisKey = (keyId: string): string => `ai:key:invalid:${keyId}`;
const disabledModelRedisKey = (model: string): string => `ai:model:disabled:${model}`;
const healthRedisKey = (group: string, model: string): string => `ai:health:${group}:${model}`;

const executePipeline = async (
  commands: readonly (readonly string[])[],
  options: RedisStoreOptions = {},
): Promise<readonly UpstashPipelineResultItem[] | null> => {
  if (commands.length === 0) {
    return [];
  }
  try {
    const { url, token } = resolveUpstashCredentials(options.redisUrl, options.redisToken);
    const fetchFn = options.fetchImpl ?? fetch;
    const response = await fetchFn(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(REDIS_TIMEOUT_MS),
    });
    if (!response.ok) {
      logger.warn({ status: response.status }, "AI cooldown Redis pipeline returned non-2xx");
      return null;
    }
    const parsed: unknown = await response.json();
    return Array.isArray(parsed) ? (parsed as readonly UpstashPipelineResultItem[]) : null;
  } catch (error) {
    logger.warn(
      { errorName: error instanceof Error ? error.name : "UnknownError" },
      "AI cooldown Redis pipeline unavailable",
    );
    return null;
  }
};

const parseCooldownExpiresAt = (raw: unknown, nowMs: number): number | null => {
  if (typeof raw !== "string") {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<StoredCooldownValue>;
    if (typeof parsed.expiresAt === "number" && parsed.expiresAt > nowMs) {
      return parsed.expiresAt;
    }
    return null;
  } catch {
    return null;
  }
};

const parseHealthScore = (raw: unknown): number => {
  if (typeof raw !== "string") {
    return 1.0;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<StoredHealthValue>;
    const s = typeof parsed.s === "number" && parsed.s >= 0 ? parsed.s : 0;
    const f = typeof parsed.f === "number" && parsed.f >= 0 ? parsed.f : 0;
    const total = s + f;
    return total > 0 ? s / total : 1.0;
  } catch {
    return 1.0;
  }
};

export const loadCooldownSnapshot = async (
  params: {
    readonly groups: readonly string[];
    readonly models: readonly string[];
    readonly keyIds: readonly string[];
    readonly nowMs?: number;
  },
  options: RedisStoreOptions = {},
): Promise<CooldownSnapshot> => {
  const snapshot = createEmptySnapshot();
  const nowMs = params.nowMs ?? Date.now();
  const commands: string[][] = [];

  interface KeySlot {
    readonly kind: "group" | "global" | "step" | "invalid" | "disabled" | "health";
    readonly id: string;
  }
  const slots: KeySlot[] = [];

  for (const model of params.models) {
    commands.push(["GET", globalCooldownKey(model)]);
    slots.push({ kind: "global", id: model });

    commands.push(["GET", disabledModelRedisKey(model)]);
    slots.push({ kind: "disabled", id: model });
  }

  for (const keyId of params.keyIds) {
    commands.push(["GET", invalidKeyRedisKey(keyId)]);
    slots.push({ kind: "invalid", id: keyId });
  }

  for (const group of params.groups) {
    for (const model of params.models) {
      const pair = `${group}:${model}`;
      commands.push(["GET", groupCooldownKey(group, model)]);
      slots.push({ kind: "group", id: pair });

      commands.push(["GET", overloadStepKey(group, model)]);
      slots.push({ kind: "step", id: pair });

      commands.push(["GET", healthRedisKey(group, model)]);
      slots.push({ kind: "health", id: pair });
    }
  }

  const results = await executePipeline(commands, options);
  if (results === null) {
    return snapshot;
  }

  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    const value = results[i]?.result;
    if (slot === undefined || value === null || value === undefined) {
      continue;
    }

    if (slot.kind === "global") {
      const exp = parseCooldownExpiresAt(value, nowMs);
      if (exp !== null) {
        snapshot.globalCooldowns.set(slot.id, exp);
      }
    } else if (slot.kind === "group") {
      const exp = parseCooldownExpiresAt(value, nowMs);
      if (exp !== null) {
        snapshot.groupCooldowns.set(slot.id, exp);
      }
    } else if (slot.kind === "step") {
      const step = Number.parseInt(String(value), 10);
      if (Number.isInteger(step) && step > 0) {
        snapshot.overloadSteps.set(slot.id, step);
      }
    } else if (slot.kind === "invalid" && value === "1") {
      snapshot.invalidKeyIds.add(slot.id);
    } else if (slot.kind === "disabled" && value === "1") {
      snapshot.disabledModels.add(slot.id);
    } else if (slot.kind === "health") {
      snapshot.healthScores.set(slot.id, parseHealthScore(value));
    }
  }

  return snapshot;
};

export const setGroupCooldown = async (
  group: string,
  model: string,
  durationMs: number,
  type: CooldownType,
  snapshot: CooldownSnapshot,
  options: RedisStoreOptions = {},
  nowMs = Date.now(),
): Promise<void> => {
  const safeMs = Math.max(1_000, Math.ceil(durationMs));
  const expiresAt = nowMs + safeMs;
  const ttlSec = Math.max(1, Math.ceil(safeMs / 1000));
  snapshot.groupCooldowns.set(`${group}:${model}`, expiresAt);

  const value: StoredCooldownValue = { expiresAt, type };
  await executePipeline(
    [["SET", groupCooldownKey(group, model), JSON.stringify(value), "EX", String(ttlSec)]],
    options,
  );
};

export const setGlobalModelCooldown = async (
  model: string,
  durationMs: number,
  type: CooldownType,
  snapshot: CooldownSnapshot,
  options: RedisStoreOptions = {},
  nowMs = Date.now(),
): Promise<void> => {
  const safeMs = Math.max(1_000, Math.ceil(durationMs));
  const expiresAt = nowMs + safeMs;
  const ttlSec = Math.max(1, Math.ceil(safeMs / 1000));
  snapshot.globalCooldowns.set(model, expiresAt);

  const value: StoredCooldownValue = { expiresAt, type };
  await executePipeline(
    [["SET", globalCooldownKey(model), JSON.stringify(value), "EX", String(ttlSec)]],
    options,
  );
};

export const applyOverloadLadder = async (
  group: string,
  model: string,
  snapshot: CooldownSnapshot,
  options: RedisStoreOptions = {},
  nowMs = Date.now(),
): Promise<{ readonly step: number; readonly lockMs: number }> => {
  const pair = `${group}:${model}`;
  const prevStep = snapshot.overloadSteps.get(pair) ?? 0;
  const nextStep = Math.min(prevStep + 1, OVERLOAD_LADDER_MS.length);
  const lockMs: number = OVERLOAD_LADDER_MS[nextStep - 1] ?? OVERLOAD_LADDER_MS[2];
  const expiresAt = nowMs + lockMs;
  const ttlSec = Math.ceil(lockMs / 1000);

  snapshot.overloadSteps.set(pair, nextStep);
  snapshot.groupCooldowns.set(pair, expiresAt);
  snapshot.globalCooldowns.set(model, expiresAt);

  const cdVal: StoredCooldownValue = { expiresAt, type: "overload" };
  await executePipeline(
    [
      [
        "SET",
        overloadStepKey(group, model),
        String(nextStep),
        "EX",
        String(OVERLOAD_STEP_TTL_SECONDS),
      ],
      ["SET", groupCooldownKey(group, model), JSON.stringify(cdVal), "EX", String(ttlSec)],
      ["SET", globalCooldownKey(model), JSON.stringify(cdVal), "EX", String(ttlSec)],
    ],
    options,
  );

  return { step: nextStep, lockMs };
};

export const markKeyInvalidated = async (
  keyId: string,
  snapshot: CooldownSnapshot,
  options: RedisStoreOptions = {},
): Promise<void> => {
  snapshot.invalidKeyIds.add(keyId);
  await executePipeline(
    [["SET", invalidKeyRedisKey(keyId), "1", "EX", String(KEY_INVALID_TTL_SECONDS)]],
    options,
  );
};

export const markModelDisabled = async (
  model: string,
  snapshot: CooldownSnapshot,
  options: RedisStoreOptions = {},
): Promise<void> => {
  snapshot.disabledModels.add(model);
  await executePipeline(
    [["SET", disabledModelRedisKey(model), "1", "EX", String(MODEL_DISABLED_TTL_SECONDS)]],
    options,
  );
};

export const recordHealthOutcome = async (
  group: string,
  model: string,
  outcome: "success" | "fail",
  snapshot: CooldownSnapshot,
  options: RedisStoreOptions = {},
): Promise<void> => {
  const pair = `${group}:${model}`;
  const current = snapshot.healthScores.get(pair) ?? 1.0;
  const nextScore =
    outcome === "success" ? Math.min(1, current * 0.7 + 0.3) : Math.max(0, current * 0.7);
  snapshot.healthScores.set(pair, nextScore);

  const payload: StoredHealthValue = outcome === "success" ? { s: 1, f: 0 } : { s: 0, f: 1 };
  await executePipeline(
    [
      [
        "SET",
        healthRedisKey(group, model),
        JSON.stringify(payload),
        "EX",
        String(HEALTH_TTL_SECONDS),
      ],
    ],
    options,
  );
};
