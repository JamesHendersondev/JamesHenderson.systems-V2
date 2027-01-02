import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");
const MIGRATIONS_DIR = path.join(REPO_ROOT, "src/server/db/migrations");
const JOURNAL_PATH = path.join(MIGRATIONS_DIR, "meta/_journal.json");
const BASELINE_FLAG = "--baseline";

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

const readJournalEntry = (tag) => {
  const journal = JSON.parse(readFileSync(JOURNAL_PATH, "utf8"));
  const entry = Array.isArray(journal.entries)
    ? journal.entries.find((item) => item.tag === tag)
    : undefined;
  if (!entry || typeof entry.when !== "number") {
    throw new Error(`Migration journal entry "${tag}" not found in meta/_journal.json.`);
  }
  const sqlContent = readFileSync(path.join(MIGRATIONS_DIR, `${tag}.sql`), "utf8");
  const hash = createHash("sha256").update(sqlContent).digest("hex");
  return { hash, createdAt: entry.when };
};

const baselineInitialMigration = async (sql) => {
  const tableRows = await sql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN ('contact_inquiries', 'notes', 'contact_replies')
  `;
  const existing = new Set(tableRows.map((row) => String(row.table_name)));

  if (!existing.has("contact_inquiries") || !existing.has("notes")) {
    throw new Error(
      "Cannot baseline: expected existing public.contact_inquiries and public.notes tables.",
    );
  }

  await sql`CREATE SCHEMA IF NOT EXISTS "drizzle"`;
  await sql`
    CREATE TABLE IF NOT EXISTS "drizzle"."__drizzle_migrations" (
      id SERIAL PRIMARY KEY,
      hash text NOT NULL,
      created_at bigint
    )
  `;

  const countRows = await sql`SELECT count(*)::int AS count FROM "drizzle"."__drizzle_migrations"`;
  const count = Number(countRows[0]?.count ?? 0);
  if (count > 0) {
    process.stdout.write(
      `Migration ledger already contains ${count} entry(s); skipping baseline.\n`,
    );
    return;
  }

  const entry0000 = readJournalEntry("0000_many_lady_ursula");
  await sql`
    INSERT INTO "drizzle"."__drizzle_migrations" (hash, created_at)
    VALUES (${entry0000.hash}, ${entry0000.createdAt})
  `;
  process.stdout.write("Baselined 0000_many_lady_ursula in drizzle.__drizzle_migrations.\n");

  if (existing.has("contact_replies")) {
    const entry0001 = readJournalEntry("0001_curvy_toad");
    await sql`
      INSERT INTO "drizzle"."__drizzle_migrations" (hash, created_at)
      VALUES (${entry0001.hash}, ${entry0001.createdAt})
    `;
    process.stdout.write("Baselined 0001_curvy_toad (contact_replies already exists).\n");
  }
};

const run = async () => {
  const shouldBaseline = process.argv.includes(BASELINE_FLAG);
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
    if (shouldBaseline) {
      await baselineInitialMigration(sql);
    }
    await migrate(db, { migrationsFolder: MIGRATIONS_DIR });
    process.stdout.write("Migrations applied over HTTPS.\n");
  } catch (error) {
    const code = extractPgCode(error);
    if (code === "42P07") {
      process.stderr.write(
        "Migration halted (PostgreSQL 42P07: table already exists). Run `node scripts/db-migrate.mjs --baseline` once if public.contact_inquiries and public.notes already exist, or use a fresh DB/branch.\n",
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
