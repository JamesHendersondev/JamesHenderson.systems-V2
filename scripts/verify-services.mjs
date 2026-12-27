import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const loadEnvFile = (filename) => {
  const filePath = path.resolve(import.meta.dirname, "..", filename);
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

loadEnvFile(".env.local");
loadEnvFile(".env");

const green = (text) => `\x1b[32m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;
const cyan = (text) => `\x1b[36m${text}\x1b[0m`;
const dim = (text) => `\x1b[2m${text}\x1b[0m`;

const normalizeRedisUrl = (rawUrl, rawToken) => {
  let url = (rawUrl || "").trim();
  let token = (rawToken || "").trim();
  if (url.startsWith("redis://") || url.startsWith("rediss://")) {
    try {
      const parsed = new URL(url);
      url = `https://${parsed.hostname}`;
      if (!token && parsed.password) {
        token = decodeURIComponent(parsed.password);
      }
    } catch {
      // Handled in caller
    }
  }
  return { url: url.replace(/\/+$/, ""), token };
};

const testRedis = async () => {
  process.stdout.write(`\n${cyan("[1/3] Checking Upstash Redis REST...")}\n`);
  const { url, token } = normalizeRedisUrl(
    process.env.UPSTASH_REDIS_REST_URL,
    process.env.UPSTASH_REDIS_REST_TOKEN,
  );

  if (!url || !token) {
    process.stdout.write(
      `  ${red("✗ FAILED:")} UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN is missing.\n`,
    );
    return false;
  }

  const startMs = performance.now();
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["SET", "test:ping", "pong", "EX", "60"],
        ["GET", "test:ping"],
        ["DEL", "test:ping"],
      ]),
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      process.stdout.write(
        `  ${red("✗ FAILED:")} Upstash returned HTTP ${res.status} (${res.statusText})\n`,
      );
      return false;
    }

    const data = await res.json();
    const getResult = data[1]?.result;
    const latency = (performance.now() - startMs).toFixed(1);

    if (getResult === "pong") {
      process.stdout.write(
        `  ${green("✓ PASS:")} Redis SET -> GET -> DEL atomic pipeline verified (${latency} ms)\n`,
      );
      return true;
    }

    process.stdout.write(
      `  ${red("✗ FAILED:")} Unexpected Redis response: ${JSON.stringify(data)}\n`,
    );
    return false;
  } catch (err) {
    process.stdout.write(`  ${red("✗ FAILED:")} ${err.message}\n`);
    return false;
  }
};

const testTelegram = async () => {
  process.stdout.write(`\n${cyan("[2/3] Checking Telegram Alert Relay...")}\n`);
  const botToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();

  if (!botToken || !chatId) {
    process.stdout.write(
      `  ${red("✗ FAILED:")} TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing in .env.local.\n`,
    );
    return false;
  }

  const timestamp = new Date().toISOString();
  const text = `🟢 *[JamesHenderson.systems-V2]*\nService check verified successfully.\n\n• *Time:* \`${timestamp}\`\n• *Host:* \`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}\``;

  const startMs = performance.now();
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });

    const data = await res.json();
    const latency = (performance.now() - startMs).toFixed(1);

    if (res.ok && data.ok) {
      process.stdout.write(
        `  ${green("✓ PASS:")} Telegram alert sent to Chat ID ${chatId} (${latency} ms)\n`,
      );
      return true;
    }

    process.stdout.write(
      `  ${red("✗ FAILED:")} Telegram API error: ${data.description || res.statusText}\n`,
    );
    return false;
  } catch (err) {
    process.stdout.write(`  ${red("✗ FAILED:")} ${err.message}\n`);
    return false;
  }
};

const testPostgres = async () => {
  process.stdout.write(`\n${cyan("[3/3] Checking Neon PostgreSQL & Syncing Schemas...")}\n`);
  const dbUrl = (process.env.DATABASE_URL || "").trim();

  if (!dbUrl) {
    process.stdout.write(`  ${red("✗ FAILED:")} DATABASE_URL is missing in .env.local.\n`);
    return false;
  }

  try {
    const sql = neon(dbUrl, {
      fetchOptions: { signal: AbortSignal.timeout(10000) },
    });

    const startPing = performance.now();
    const ping = await sql`SELECT 1 AS alive, current_database() AS db_name`;
    const pingLatency = (performance.now() - startPing).toFixed(1);

    process.stdout.write(
      `  ${green("✓ Connected:")} Database "${ping[0].db_name}" reached over HTTPS (${pingLatency} ms)\n`,
    );

    await sql`
      CREATE TABLE IF NOT EXISTS contact_inquiries (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(120) NOT NULL,
        email VARCHAR(254) NOT NULL,
        message TEXT NOT NULL,
        locale VARCHAR(2) NOT NULL DEFAULT 'en',
        ip_hash VARCHAR(64) NOT NULL,
        read_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '90 days'),
        CONSTRAINT contact_inquiries_locale_check CHECK (locale in ('en', 'de')),
        CONSTRAINT contact_inquiries_ip_hash_hex_check CHECK (ip_hash ~ '^[0-9a-f]{64}$'),
        CONSTRAINT contact_inquiries_message_len_check CHECK (char_length(message) <= 5000)
      )
    `;

    await sql`ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS read_at TIMESTAMPTZ`;

    await sql`
      CREATE INDEX IF NOT EXISTS contact_inquiries_created_at_desc_idx
      ON contact_inquiries (created_at DESC)
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS contact_inquiries_expires_at_idx
      ON contact_inquiries (expires_at)
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS notes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(120) NOT NULL UNIQUE,
        topic VARCHAR(40) NOT NULL,
        title_en VARCHAR(160) NOT NULL,
        title_de VARCHAR(160) NOT NULL,
        summary_en VARCHAR(320) NOT NULL,
        summary_de VARCHAR(320) NOT NULL,
        p1_en TEXT NOT NULL,
        p1_de TEXT NOT NULL,
        p2_en TEXT NOT NULL,
        p2_de TEXT NOT NULL,
        sidenote_en TEXT,
        sidenote_de TEXT,
        code_snippet TEXT,
        code_filename VARCHAR(80),
        code_lang VARCHAR(20) DEFAULT 'typescript',
        read_time_minutes INTEGER DEFAULT 5 NOT NULL,
        related_case_study_slug VARCHAR(60),
        published_at VARCHAR(10) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;

    const countNotes = await sql`SELECT count(*)::int AS count FROM notes`;
    const notesCount = countNotes[0]?.count ?? 0;

    if (notesCount === 0) {
      process.stdout.write(
        `  ${dim("Seeding 5 baseline lab notes into PostgreSQL table notes...")}\n`,
      );
      const enNotes = JSON.parse(
        readFileSync(path.resolve(import.meta.dirname, "../messages/en/notes.json"), "utf8"),
      );
      const deNotes = JSON.parse(
        readFileSync(path.resolve(import.meta.dirname, "../messages/de/notes.json"), "utf8"),
      );

      const baseline = [
        {
          slug: "outbox-cache-race",
          topic: "distributed-systems",
          publishedAt: "2026-10-14",
          readTime: 6,
          related: "sonderix-core",
          key: "outboxCacheRace",
        },
        {
          slug: "paseto-clock-skew",
          topic: "cryptography",
          publishedAt: "2026-11-02",
          readTime: 5,
          related: "axiom-auth",
          key: "pasetoClockSkew",
        },
        {
          slug: "v8-isolate-streaming",
          topic: "edge-runtime",
          publishedAt: "2026-11-19",
          readTime: 5,
          related: "axiom-auth",
          key: "v8IsolateStreaming",
        },
        {
          slug: "argon2id-memory-bounds",
          topic: "security",
          publishedAt: "2026-12-03",
          readTime: 4,
          related: "axiom-auth",
          key: "argon2idMemoryBounds",
        },
        {
          slug: "dpop-atomic-nonce",
          topic: "cryptography",
          publishedAt: "2026-12-18",
          readTime: 5,
          related: "axiom-auth",
          key: "dpopAtomicNonce",
        },
      ];

      for (const item of baseline) {
        const en = enNotes.entries[item.key];
        const de = deNotes.entries[item.key];
        await sql`
          INSERT INTO notes (
            slug, topic, title_en, title_de, summary_en, summary_de,
            p1_en, p1_de, p2_en, p2_de, sidenote_en, sidenote_de,
            read_time_minutes, related_case_study_slug, published_at
          ) VALUES (
            ${item.slug}, ${item.topic}, ${en.title}, ${de.title}, ${en.summary}, ${de.summary},
            ${en.p1}, ${de.p1}, ${en.p2}, ${de.p2}, ${en.sidenote}, ${de.sidenote},
            ${item.readTime}, ${item.related}, ${item.publishedAt}
          ) ON CONFLICT (slug) DO NOTHING
        `;
      }
    }

    const countInquiries = await sql`SELECT count(*)::int AS count FROM contact_inquiries`;
    const finalNotes = await sql`SELECT count(*)::int AS count FROM notes`;

    process.stdout.write(
      `  ${green("✓ PASS:")} Database synced (contact_inquiries: ${countInquiries[0]?.count ?? 0} rows, notes: ${finalNotes[0]?.count ?? 0} published)\n`,
    );
    return true;
  } catch (err) {
    process.stdout.write(`  ${red("✗ FAILED:")} ${err.message}\n`);
    return false;
  }
};

const run = async () => {
  process.stdout.write("============================================================\n");
  process.stdout.write(" JamesHenderson.systems-V2 — Integrated Service Diagnostics \n");
  process.stdout.write("============================================================\n");

  const redisOk = await testRedis();
  const telegramOk = await testTelegram();
  const postgresOk = await testPostgres();

  process.stdout.write("\n------------------------------------------------------------\n");
  if (redisOk && telegramOk && postgresOk) {
    process.stdout.write(
      `${green("ALL SYSTEMS OPERATIONAL:")} Redis, Telegram, and PostgreSQL are ready.\n`,
    );
    process.exit(0);
  } else {
    process.stdout.write(
      `${red("DIAGNOSTICS FAILED:")} Review the error messages above to adjust .env.local.\n\n`,
    );
    process.exit(1);
  }
};

void run();
