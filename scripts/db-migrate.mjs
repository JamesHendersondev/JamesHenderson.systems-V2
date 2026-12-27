import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const MIGRATIONS_DIR = path.join(REPO_ROOT, "src/server/db/migrations");

const loadEnvFile = (filename) => {
  const filePath = path.join(REPO_ROOT, filename);
  if (!existsSync(filePath)) {
    return;
  }
  const content = readFileSync(filePath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }
    const eqIdx = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

const extractPgCode = (error) => {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }
  if (typeof error.code === "string") {
    return error.code;
  }
  if (typeof error.cause === "object" && error.cause !== null) {
    if (typeof error.cause.code === "string") {
      return error.cause.code;
    }
  }
  return undefined;
};

const run = async () => {
  loadEnvFile(".env.local");
  loadEnvFile(".env");

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    process.stderr.write("DATABASE_URL is missing in .env.local or .env.\n");
    process.exit(1);
  }

  let parsed;
  try {
    parsed = new URL(databaseUrl);
  } catch {
    process.stderr.write("DATABASE_URL is not a valid URL.\n");
    process.exit(1);
  }

  if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") {
    process.stderr.write("DATABASE_URL must start with postgres:// or postgresql://.\n");
    process.exit(1);
  }

  const sql = neon(databaseUrl, {
    fetchOptions: { signal: AbortSignal.timeout(15_000) },
  });
  const db = drizzle(sql);

  try {
    await migrate(db, { migrationsFolder: MIGRATIONS_DIR });
    process.stdout.write("Migrations applied over HTTPS.\n");
  } catch (error) {
    const code = extractPgCode(error);
    if (code === "42P07") {
      process.stderr.write(
        "Migration halted (PostgreSQL 42P07: table already exists). Use a fresh DB/branch or baseline drizzle.__drizzle_migrations before re-running.\n",
      );
    } else {
      process.stderr.write(
        `Migration failed: ${error instanceof Error ? error.message : String(error)}\n`,
      );
    }
    process.exit(1);
  }
};

void run();
