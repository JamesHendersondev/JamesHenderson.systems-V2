import pino, { type DestinationStream, type Logger, type LoggerOptions } from "pino";

export const REDACT_PATHS = [
  "headers.authorization",
  "headers.cookie",
  'headers["x-api-key"]',
  "req.headers.authorization",
  "req.headers.cookie",
  'req.headers["x-api-key"]',
  "*.DATABASE_URL",
  "*.ADMIN_PASSKEY",
  "*.ADMIN_SESSION_SECRET",
  "*.IP_HASH_PEPPER",
  "*.ALTCHA_HMAC_KEY",
  "*.UPSTASH_REDIS_REST_TOKEN",
  "*.TELEGRAM_BOT_TOKEN",
  "*.RESEND_API_KEY",
  "*.GEMINI_API_KEYS_JSON",
  "DATABASE_URL",
  "ADMIN_PASSKEY",
  "ADMIN_SESSION_SECRET",
  "IP_HASH_PEPPER",
  "ALTCHA_HMAC_KEY",
  "UPSTASH_REDIS_REST_TOKEN",
  "TELEGRAM_BOT_TOKEN",
  "RESEND_API_KEY",
  "GEMINI_API_KEYS_JSON",
  "*.password",
  "*.passkey",
  "*.token",
  "*.secret",
] as const;

export interface CreateLoggerOptions {
  readonly level?: LoggerOptions["level"];
  readonly nodeEnv?: string;
  readonly destination?: DestinationStream;
}

const resolveLogLevel = (nodeEnv: string | undefined): NonNullable<LoggerOptions["level"]> => {
  if (nodeEnv === "test") {
    return "silent";
  }
  if (nodeEnv === "production") {
    return "info";
  }
  return "debug";
};

export const createLogger = (options: CreateLoggerOptions = {}): Logger => {
  const nodeEnv = options.nodeEnv ?? process.env.NODE_ENV;
  const pinoOptions: LoggerOptions = {
    level: options.level ?? resolveLogLevel(nodeEnv),
    base: {
      service: "jameshenderson-systems-v2",
    },
    redact: {
      paths: [...REDACT_PATHS],
      censor: "[REDACTED]",
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  };

  if (options.destination !== undefined) {
    return pino(pinoOptions, options.destination);
  }
  return pino(pinoOptions);
};

export const logger = createLogger();
