import { createHash } from "node:crypto";
import { z } from "zod";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

export type GeminiKeyTier = "free" | "paid";

export interface ParsedGeminiKey {
  readonly group: string;
  readonly key: string;
  readonly tier: GeminiKeyTier;
  readonly keyId: string;
}

export const DEFAULT_LITE_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-3.1-flash-lite-preview",
] as const;

export const DEFAULT_PRIMARY_MODELS = [
  "gemini-3.6-flash",
  "gemini-3.5-flash",
  "gemini-2.5-flash",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-flash-latest",
  "gemini-3-flash-preview",
] as const;

const DISALLOWED_MODEL_SUBSTRINGS = [
  "tts",
  "omni",
  "pro",
  "deep-research",
  "embedding",
  "image",
  "video",
  "veo",
  "customtools",
] as const;

const GeminiKeyEntrySchema = z.object({
  group: z.union([z.string().trim().min(1).max(24), z.number().int().nonnegative()]),
  key: z.string().trim().min(1).max(256),
  tier: z.enum(["free", "paid"]).default("free"),
});

const GeminiKeyListSchema = z.array(GeminiKeyEntrySchema).min(1);

export const computeKeyId = (rawKey: string): string =>
  createHash("sha256").update(rawKey, "utf8").digest("hex").slice(0, 16);

export const isStandardFreeGeminiModel = (modelId: string): boolean => {
  const lower = modelId.trim().toLowerCase();
  if (!lower.startsWith("gemini")) {
    return false;
  }
  if (lower === "gemini-2.5-flash-lite") {
    return false;
  }
  for (const token of DISALLOWED_MODEL_SUBSTRINGS) {
    if (lower.includes(token)) {
      return false;
    }
  }
  return lower.includes("flash") || lower.includes("lite");
};

const normalizeGroupLabel = (rawGroup: string | number): string => {
  if (typeof rawGroup === "number") {
    return `G${rawGroup}`;
  }
  return rawGroup.trim().toUpperCase();
};

const parseModelList = (rawCsv: string | undefined, fallback: readonly string[]): string[] => {
  const source =
    rawCsv !== undefined && rawCsv.trim() !== ""
      ? rawCsv
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item !== "")
      : [...fallback];

  const seen = new Set<string>();
  const clean: string[] = [];
  for (const model of source) {
    if (!isStandardFreeGeminiModel(model) || seen.has(model)) {
      continue;
    }
    seen.add(model);
    clean.push(model);
  }
  return clean;
};

export const loadGeminiKeys = (explicitJson?: string): readonly ParsedGeminiKey[] => {
  const raw =
    explicitJson !== undefined ? explicitJson.trim() : getServerEnv().GEMINI_API_KEYS_JSON;
  if (!raw) {
    return [];
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(raw) as unknown;
  } catch {
    throw new AppError("GEMINI_API_KEYS_JSON is not valid JSON", {
      status: 500,
      code: "AI_CONFIG_ERROR",
      publicDetail: "AI configuration is invalid.",
    });
  }

  const parsed = GeminiKeyListSchema.safeParse(parsedJson);
  if (!parsed.success) {
    throw new AppError("GEMINI_API_KEYS_JSON failed schema validation", {
      status: 500,
      code: "AI_CONFIG_ERROR",
      publicDetail: "AI configuration is invalid.",
    });
  }

  const seenKeys = new Set<string>();
  const result: ParsedGeminiKey[] = [];
  for (const entry of parsed.data) {
    const cleanKey = entry.key.trim();
    const keyId = computeKeyId(cleanKey);
    if (seenKeys.has(keyId)) {
      continue;
    }
    seenKeys.add(keyId);
    result.push({
      group: normalizeGroupLabel(entry.group),
      key: cleanKey,
      tier: entry.tier,
      keyId,
    });
  }
  return result;
};

export const loadOrderedModels = (overrides?: {
  readonly liteCsv?: string;
  readonly primaryCsv?: string;
}): {
  readonly liteModels: readonly string[];
  readonly primaryModels: readonly string[];
  readonly orderedModels: readonly string[];
} => {
  const env =
    overrides?.liteCsv === undefined || overrides?.primaryCsv === undefined ? getServerEnv() : null;
  const liteModels = parseModelList(
    overrides?.liteCsv ?? env?.GEMINI_LITE_MODELS,
    DEFAULT_LITE_MODELS,
  );
  const primaryModels = parseModelList(
    overrides?.primaryCsv ?? env?.GEMINI_PRIMARY_MODELS,
    DEFAULT_PRIMARY_MODELS,
  );

  // Lite models run first; primary Flash models serve strictly as backup if Lite models rate-limit or cool down.
  const seen = new Set<string>();
  const orderedModels: string[] = [];
  for (const model of [...liteModels, ...primaryModels]) {
    if (!seen.has(model)) {
      seen.add(model);
      orderedModels.push(model);
    }
  }
  return { liteModels, primaryModels, orderedModels };
};
