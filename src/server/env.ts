import { z } from "zod";

const REQUIRED_IN_PROD_KEYS = [
  "NEXT_PUBLIC_SITE_URL",
  "DATABASE_URL",
  "ADMIN_PASSKEY",
  "ADMIN_SESSION_SECRET",
  "IP_HASH_PEPPER",
  "ALTCHA_HMAC_KEY",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID",
] as const;

const MIN_SECRET_LENGTH_KEYS = [
  "ADMIN_SESSION_SECRET",
  "IP_HASH_PEPPER",
  "ALTCHA_HMAC_KEY",
] as const;

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

const GeminiKeyEntryEnvSchema = z.object({
  group: z.union([z.string().trim().min(1).max(24), z.number().int().nonnegative()]),
  key: z.string().trim().min(1).max(256),
  tier: z.enum(["free", "paid"]).default("free"),
});

const optionalString = z
  .string()
  .transform((value) => {
    const trimmed = value.trim();
    return trimmed === "" ? undefined : trimmed;
  })
  .optional();

const parseUrlSafe = (raw: string): URL | undefined => {
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
};

const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    NEXT_PUBLIC_SITE_URL: optionalString,
    DATABASE_URL: optionalString,
    ADMIN_PASSKEY: optionalString,
    ADMIN_SESSION_SECRET: optionalString,
    IP_HASH_PEPPER: optionalString,
    ALTCHA_HMAC_KEY: optionalString,
    UPSTASH_REDIS_REST_URL: optionalString,
    UPSTASH_REDIS_REST_TOKEN: optionalString,
    TELEGRAM_BOT_TOKEN: optionalString,
    TELEGRAM_CHAT_ID: optionalString,
    RESEND_API_KEY: optionalString,
    RESEND_FROM_EMAIL: optionalString,
    GEMINI_API_KEYS_JSON: optionalString,
    GEMINI_LITE_MODELS: optionalString,
    GEMINI_PRIMARY_MODELS: optionalString,
    AI_DAILY_GLOBAL_CAP: optionalString,
    AI_WORKERS_FALLBACK_MODEL: optionalString,
  })
  .superRefine((data, ctx) => {
    const isProd = data.NODE_ENV === "production";

    if (isProd) {
      for (const key of REQUIRED_IN_PROD_KEYS) {
        if (!data[key]) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: "Required in production",
          });
        }
      }

      for (const key of MIN_SECRET_LENGTH_KEYS) {
        const value = data[key];
        if (value !== undefined && value.length < 32) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: "Must be at least 32 characters in production",
          });
        }
      }
    }

    if (
      data.ADMIN_PASSKEY !== undefined &&
      data.ADMIN_SESSION_SECRET !== undefined &&
      data.ADMIN_PASSKEY === data.ADMIN_SESSION_SECRET
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["ADMIN_SESSION_SECRET"],
        message: "Must be distinct from ADMIN_PASSKEY",
      });
    }

    if (data.NEXT_PUBLIC_SITE_URL !== undefined) {
      const siteUrl = parseUrlSafe(data.NEXT_PUBLIC_SITE_URL);
      if (siteUrl === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["NEXT_PUBLIC_SITE_URL"],
          message: "Must be a valid URL",
        });
      } else if (
        isProd &&
        (siteUrl.protocol !== "https:" || LOOPBACK_HOSTS.has(siteUrl.hostname))
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["NEXT_PUBLIC_SITE_URL"],
          message: "Must be a non-localhost https URL in production",
        });
      }
    }

    if (data.UPSTASH_REDIS_REST_URL !== undefined) {
      const redisUrl = parseUrlSafe(data.UPSTASH_REDIS_REST_URL);
      if (redisUrl === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["UPSTASH_REDIS_REST_URL"],
          message: "Must be a valid URL",
        });
      } else if (isProd && redisUrl.protocol !== "https:") {
        ctx.addIssue({
          code: "custom",
          path: ["UPSTASH_REDIS_REST_URL"],
          message: "Must be a valid https URL in production",
        });
      }
    }

    if (
      data.DATABASE_URL !== undefined &&
      !data.DATABASE_URL.startsWith("postgres://") &&
      !data.DATABASE_URL.startsWith("postgresql://")
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["DATABASE_URL"],
        message: "Must start with postgres:// or postgresql://",
      });
    }

    if (data.RESEND_API_KEY !== undefined && /\s/.test(data.RESEND_API_KEY)) {
      ctx.addIssue({
        code: "custom",
        path: ["RESEND_API_KEY"],
        message: "Must not contain whitespace",
      });
    }

    if (
      data.RESEND_FROM_EMAIL !== undefined &&
      !z.email().safeParse(data.RESEND_FROM_EMAIL).success
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["RESEND_FROM_EMAIL"],
        message: "Must be a valid email address",
      });
    }

    if (data.GEMINI_API_KEYS_JSON !== undefined) {
      try {
        const parsedJson: unknown = JSON.parse(data.GEMINI_API_KEYS_JSON);
        const listCheck = z.array(GeminiKeyEntryEnvSchema).min(1).safeParse(parsedJson);
        if (!listCheck.success) {
          ctx.addIssue({
            code: "custom",
            path: ["GEMINI_API_KEYS_JSON"],
            message: "Must be a non-empty JSON array of { group, key, tier }",
          });
        }
      } catch {
        ctx.addIssue({
          code: "custom",
          path: ["GEMINI_API_KEYS_JSON"],
          message: "Must be valid JSON",
        });
      }
    }

    if (data.AI_DAILY_GLOBAL_CAP !== undefined) {
      const cap = Number(data.AI_DAILY_GLOBAL_CAP);
      if (!Number.isInteger(cap) || cap <= 0) {
        ctx.addIssue({
          code: "custom",
          path: ["AI_DAILY_GLOBAL_CAP"],
          message: "Must be a positive integer",
        });
      }
    }
  });

export type ServerEnv = z.infer<typeof envSchema>;

let cachedEnv: ServerEnv | undefined;

export const parseServerEnv = (rawEnv: NodeJS.ProcessEnv): ServerEnv => {
  const result = envSchema.safeParse(rawEnv);
  if (!result.success) {
    const summary = result.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid server environment: ${summary}`);
  }
  return result.data;
};

export const getServerEnv = (): ServerEnv => {
  if (cachedEnv !== undefined) {
    return cachedEnv;
  }
  cachedEnv = parseServerEnv(process.env);
  return cachedEnv;
};

export const resetServerEnvCache = (): void => {
  cachedEnv = undefined;
};
