import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import { contactInquiries } from "@/server/db/schema/contact";
import { contactReplies } from "@/server/db/schema/contact-reply";
import { notes } from "@/server/db/schema/note";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

const DEFAULT_DB_TIMEOUT_MS = 10_000;

const schema = { contactInquiries, contactReplies, notes };

export type AppDatabase = NeonHttpDatabase<typeof schema>;

const hasValidPostgresUrl = (raw: string): boolean => {
  try {
    const parsed = new URL(raw);
    return (
      (parsed.protocol === "postgres:" || parsed.protocol === "postgresql:") &&
      parsed.hostname.length > 0
    );
  } catch {
    return false;
  }
};

const resolveDatabaseUrl = (rawUrl: string | undefined): string => {
  const candidate = rawUrl !== undefined ? rawUrl.trim() : getServerEnv().DATABASE_URL?.trim();

  if (!candidate) {
    throw new AppError("DATABASE_URL is not configured", {
      status: 500,
      code: "DB_CONFIG_ERROR",
      publicDetail: "Database configuration is missing.",
    });
  }

  if (!hasValidPostgresUrl(candidate)) {
    throw new AppError("DATABASE_URL must be a valid postgres:// or postgresql:// URL", {
      status: 500,
      code: "DB_CONFIG_ERROR",
      publicDetail: "Database configuration is invalid.",
    });
  }

  return candidate;
};

export const createDbClient = (rawUrl?: string): AppDatabase => {
  const databaseUrl = resolveDatabaseUrl(rawUrl);
  const sqlClient = neon(databaseUrl, {
    fetchOptions: {
      signal: AbortSignal.timeout(DEFAULT_DB_TIMEOUT_MS),
    },
  });
  return drizzle(sqlClient, { schema });
};
