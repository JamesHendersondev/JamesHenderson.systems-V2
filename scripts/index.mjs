import { createHash, createHmac, randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { stdin as input, stdout as output } from "node:process";
import readline from "node:readline/promises";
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
const yellow = (text) => `\x1b[33m${text}\x1b[0m`;
const dim = (text) => `\x1b[2m${text}\x1b[0m`;
const bold = (text) => `\x1b[1m${text}\x1b[0m`;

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

const getSqlClient = () => {
  const dbUrl = (process.env.DATABASE_URL || "").trim();
  if (!dbUrl) {
    throw new Error("DATABASE_URL is missing in .env.local");
  }
  return neon(dbUrl, { fetchOptions: { signal: AbortSignal.timeout(10000) } });
};

const DUMMY_INQUIRIES = [
  {
    name: "Hannah Brooks",
    email: "hannah.brooks@example.com",
    message:
      "Looking for an architecture review and performance audit for our Next.js App Router and PostgreSQL backend ahead of our Q1 launch.",
    locale: "en",
    subnet: "203.0.113.0/24",
    offsetHours: 1,
  },
  {
    name: "Marcus Vance",
    email: "marcus.vance@example.com",
    message:
      "We have a 2-week technical pilot to build out edge session validation and distributed rate limiting using Cloudflare Workers. Are you available next month?",
    locale: "en",
    subnet: "198.51.100.0/24",
    offsetHours: 5,
  },
  {
    name: "Julian Richter",
    email: "julian.richter@example.com",
    message:
      "Wir planen den Relaunch unseres zweisprachigen Kundenportals und möchten die Performance und Barrierefreiheit nach WCAG 2.2 AA absichern.",
    locale: "de",
    subnet: "192.0.2.0/24",
    offsetHours: 24,
  },
  {
    name: "Elena Rostova",
    email: "elena.rostova@example.com",
    message:
      "Interested in your experience with the Transactional Outbox pattern. We are experiencing race conditions between our billing database and Redis cache invalidations under retries.",
    locale: "en",
    subnet: "203.0.113.0/24",
    offsetHours: 48,
  },
];

const SEED_NOTES = [
  {
    slug: "outbox-cache-race",
    topic: "distributed-systems",
    publishedAt: "2026-10-14",
    readTimeMinutes: 6,
    relatedCaseStudySlug: "sonderix-core",
    titleEn: "Preventing outbox and cache race conditions",
    titleDe: "Race-Conditions zwischen Outbox und Cache verhindern",
    summaryEn:
      "Why dual writes diverge after crashes and how one local transaction keeps cache invalidation durable.",
    summaryDe:
      "Warum Dual-Writes bei Abstürzen auseinanderlaufen und wie eine lokale Transaktion Cache-Invalidierungen sichert.",
    p1En: "Updating PostgreSQL and deleting a Redis key in two sequential awaits works during happy-path tests and breaks under real restarts. If the process terminates after commit but before Redis receives DEL, clients keep reading stale state until TTL expiration.",
    p1De: "PostgreSQL zu aktualisieren und direkt danach einen Redis-Schlüssel zu löschen funktioniert im Normalfall und scheitert bei Neustarts. Endet der Prozess nach dem Commit vor dem DEL-Aufruf, lesen Clients bis zum TTL-Ablauf veraltete Zustände.",
    p2En: "A transactional outbox stores the invalidation intent in the same ACID commit as the domain row — never publishing to Redis while the DB transaction is open. After commit, a relay deletes the Redis key and marks the row processed. If the relay crashes between DEL and the status update, retrying DEL is safely idempotent (at-least-once delivery).",
    p2De: "Eine Transactional Outbox legt die Invalidierungsabsicht in derselben ACID-Transaktion ab — niemals wird Redis während der offenen DB-Transaktion aufgerufen. Erst nach dem Commit löscht ein Relay den Schlüssel und markiert den Eintrag als erledigt. Ein Absturz zwischen DEL und Status-Update ist unkritisch, da Redis-DEL beim erneuten Versuch idempotent ist.",
    sidenoteEn:
      "Never delete cache keys inside the database transaction itself — if the transaction rolls back afterward, a concurrent reader repopulates the cache with pre-rollback state.",
    sidenoteDe:
      "Cache-Schlüssel niemals innerhalb der DB-Transaktion löschen — bei einem späteren Rollback füllt ein paralleler Lesezugriff den Cache wieder mit altem Stand.",
    codeFilename: "outbox-relay.ts",
    codeLang: "typescript",
    codeSnippet: `const pending = await db.query.outboxEvents.findMany({
  where: eq(outboxEvents.status, "PENDING"),
  limit: 50,
});

for (const event of pending) {
  await redis.del(event.cacheKey);
  await db
    .update(outboxEvents)
    .set({ status: "PROCESSED", processedAt: new Date() })
    .where(eq(outboxEvents.id, event.id));
}`,
  },
  {
    slug: "paseto-clock-skew",
    topic: "cryptography",
    publishedAt: "2026-11-02",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "Handling clock skew in asymmetric PASETO verification",
    titleDe: "Umgang mit Uhrabweichungen bei asymmetrischem PASETO",
    summaryEn:
      "Keeping Ed25519 public-key verification strict across edge PoPs without causing spurious 401 bursts.",
    summaryDe:
      "Ed25519-Verifizierung auf Edge-PoPs strikt halten, ohne unnötige 401-Fehler auszulösen.",
    p1En: "Even well-maintained servers drift by tens of milliseconds across regions. Rejecting freshly minted tokens with zero leeway turns normal NTP drift between a control plane and an edge Worker into intermittent login loops.",
    p1De: "Selbst sauber betriebene Server weichen um zweistellige Millisekunden ab. Wer frische Tokens ohne jeden Spielraum ablehnt, verwandelt normale NTP-Abweichungen zwischen Steuerebene und Edge-Worker in sporadische Abmeldungen.",
    p2En: "Allow a tiny explicit leeway window strictly on the nbf claim while keeping exp capped tightly and rotation states tracked explicitly across active, retiring, and revoked keys.",
    p2De: "Ein eng begrenztes Toleranzfenster ausschließlich auf dem nbf-Claim verhindert falsche Ablehnungen, während exp kurz bleibt und Schlüsselzustände explizit geführt werden.",
    sidenoteEn:
      "Keep leeway tightly bounded (5-30 seconds). Large leeway windows silently weaken short-lived token guarantees.",
    sidenoteDe:
      "Toleranzfenster stets eng halten (etwa 5-30 Sekunden). Große Fenster schwächen kurzlebige Tokens unbemerkt ab.",
    codeFilename: "verify-window.ts",
    codeLang: "typescript",
    codeSnippet: `const MAX_NBF_SKEW_MS = 15_000;

export const isWithinValidityWindow = (
  nbfMs: number,
  expMs: number,
  nowMs: number,
): boolean => nowMs + MAX_NBF_SKEW_MS >= nbfMs && nowMs < expMs;`,
  },
  {
    slug: "v8-isolate-memory-leak",
    topic: "edge-runtime",
    publishedAt: "2026-11-28",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "V8 isolate stream buffering and heap pressure",
    titleDe: "V8-Isolat Stream-Pufferung und Heap-Druck",
    summaryEn:
      "Analysis of 128MB isolate heap exhaustion caused by synchronous buffer accumulation versus TransformStream backpressure.",
    summaryDe:
      "Analyse der 128-MB-Heap-Auslastung durch synchrone Puffer-Akkumulation im Vergleich zu TransformStream-Backpressure.",
    p1En: "Profiling V8 isolate memory limits (128MB cap) under concurrent large export payloads reveals that accumulating strings or buffers retains object references in heap memory until assembly completes. Under concurrent requests, this creates acute heap pressure toward the 128MB ceiling.",
    p1De: "Die Analyse der 128-MB-Speichergrenze von V8-Isolaten bei großen Datenexporten zeigt: Werden Strings oder Puffer synchron zusammengefügt, bleiben Referenzen bis zum Abschluss im Heap. Bei parallelen Anfragen treibt dies den Speicherverbrauch an das 128-MB-Limit.",
    p2En: "Web Standards TransformStream pipelines allow chunks to flow downstream as the client consumes them, enforcing natural backpressure and keeping peak working-set memory flat.",
    p2De: "Web-Standard-TransformStream-Pipelines leiten Chunks schrittweise mit natürlichem Gegendruck an den Client weiter und halten den Spitzenverbrauch im Arbeitsspeicher konstant niedrig.",
    sidenoteEn:
      "In 128MB isolates, buffering entire exports in memory risks OOM termination; streaming transforms keep memory flat.",
    sidenoteDe:
      "In 128-MB-Isolaten riskiert die Pufferung kompletter Exporte im RAM OOM-Abbrüche; Streaming hält den Speicherverbrauch flach.",
    codeFilename: "stream-pipeline.ts",
    codeLang: "typescript",
    codeSnippet: `const transformStream = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(processChunk(chunk));
  },
});
return new Response(sourceStream.pipeThrough(transformStream));`,
  },
  {
    slug: "argon2id-wasm-benchmarks",
    topic: "cryptography",
    publishedAt: "2026-12-01",
    readTimeMinutes: 6,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "Argon2id memory hardness versus isolate concurrency",
    titleDe: "Argon2id-Speicherhärte versus Isolat-Nebenläufigkeit",
    summaryEn:
      "Evaluating memory-hard Argon2id parameters inside 128MB edge isolates and avoiding concurrency OOM failures.",
    summaryDe:
      "Bewertung speicherintensiver Argon2id-Parameter in 128-MB-Edge-Isolaten zur Vermeidung von Speichererschöpfung bei parallelen Logins.",
    p1En: "Password hashing is intentionally memory-hard to resist GPU cracking. However, allocating standard 64MiB per hash inside a 128MB Worker isolate means even two simultaneous logins exhaust available isolate RAM and cause termination.",
    p1De: "Passwort-Hashing ist absichtlich speicherintensiv, um GPU-Angriffe abzuwehren. Werden in einem 128-MB-Worker-Isolat jedoch standardmäßig 64 MiB pro Hash reserviert, führen bereits zwei gleichzeitige Anmeldungen zum Speicherüberlauf.",
    p2En: "Constrain in-isolate WASM hashing parameters strictly to the OWASP baseline (19MiB, t=2) with concurrency gates, or offload password verification to an isolated auth container with dedicated memory.",
    p2De: "Begrenzen Sie WASM-Hashing-Parameter im Isolat strikt auf die OWASP-Untergrenze (19 MiB, t=2) mit Concurrency-Gates, oder lagern Sie die Passwortprüfung auf dedizierte Auth-Container aus.",
    sidenoteEn:
      "Blindly copying server-class Argon2id parameters into 128MB isolates causes concurrency OOM crashes.",
    sidenoteDe:
      "Klassische Server-Defaults für Argon2id sprengen in 128-MB-Isolaten bei gleichzeitigen Zugriffen den RAM.",
    codeFilename: "argon2id-wasm.ts",
    codeLang: "typescript",
    codeSnippet: `import { argon2id } from "hash-wasm";

export const hashPasswordEdge = (password: string, salt: Uint8Array) =>
  argon2id({
    password,
    salt,
    parallelism: 1,
    iterations: 2,
    memorySize: 19456, // 19 MiB (OWASP baseline for 128MB isolate cap)
    hashLength: 32,
    outputType: "hex",
  });`,
  },
  {
    slug: "dpop-atomic-nonce",
    topic: "security",
    publishedAt: "2026-12-18",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    titleEn: "Atomic single-use nonce consumption with Redis Lua",
    titleDe: "Atomarer Einmal-Nonce-Verbrauch mit Redis-Lua",
    summaryEn:
      "Eliminating check-then-delete replay races on proof-of-possession and single-use refresh tokens.",
    summaryDe:
      "Prüf-und-Lösch-Rennen bei Proof-of-Possession- und Einmal-Refresh-Tokens ausschließen.",
    p1En: "Issuing GET followed by DEL from application code creates a tiny window where two parallel requests with the same token both observe a valid entry. Under retries or replay bursts, both requests pass.",
    p1De: "Getrennte GET- und DEL-Aufrufe aus der Anwendung öffnen ein kleines Zeitfenster, in dem zwei parallele Anfragen denselben gültigen Eintrag lesen und beide passieren.",
    p2En: "Executing read and delete inside a single Redis Lua script makes the transition strictly atomic on Redis's single-threaded command loop — only one caller receives the stored record while duplicates fail closed.",
    p2De: "Ein einzelnes Redis-Lua-Skript führt Lesen und Löschen untrennbar auf der Single-Thread-Schleife aus — genau eine Anfrage erhält den Datensatz, Duplikate scheitern geschlossen.",
    sidenoteEn:
      "Bound nonce TTL strictly so unredeemed entries expire automatically instead of growing Redis memory without limit.",
    sidenoteDe: "Nonce-TTLs stets fest begrenzen, damit ungenutzte Einträge automatisch ablaufen.",
    codeFilename: "consume-nonce.ts",
    codeLang: "typescript",
    codeSnippet: `const CONSUME_ONCE_LUA = \`
  local val = redis.call("GET", KEYS[1])
  if val then
    redis.call("DEL", KEYS[1])
  end
  return val
\`;`,
  },
];

const ensureSchemas = async (sql) => {
  await sql`ALTER TABLE contact_inquiries ADD COLUMN IF NOT EXISTS read_at TIMESTAMPTZ`;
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
};

const testServices = async () => {
  process.stdout.write(`\n${cyan("Running full service diagnostics...")}\n`);
  const { url: redisUrl, token: redisToken } = normalizeRedisUrl(
    process.env.UPSTASH_REDIS_REST_URL,
    process.env.UPSTASH_REDIS_REST_TOKEN,
  );

  if (redisUrl && redisToken) {
    try {
      const start = performance.now();
      const res = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: { authorization: `Bearer ${redisToken}`, "content-type": "application/json" },
        body: JSON.stringify([
          ["SET", "test:ping", "pong", "EX", "60"],
          ["GET", "test:ping"],
          ["DEL", "test:ping"],
        ]),
        signal: AbortSignal.timeout(5000),
      });
      const data = await res.json();
      const latency = (performance.now() - start).toFixed(1);
      if (res.ok && data[1]?.result === "pong") {
        process.stdout.write(
          `  ${green("✓ Upstash Redis REST:")} SET/GET/DEL pass (${latency} ms)\n`,
        );
      } else {
        process.stdout.write(
          `  ${red("✗ Upstash Redis:")} Invalid response ${JSON.stringify(data)}\n`,
        );
      }
    } catch (err) {
      process.stdout.write(`  ${red("✗ Upstash Redis:")} ${err.message}\n`);
    }
  } else {
    process.stdout.write(`  ${yellow("⚠ Upstash Redis:")} Credentials missing in .env.local\n`);
  }

  const botToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (botToken && chatId) {
    try {
      const start = performance.now();
      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: `🟢 *[Toolkit Test]* Verified from CLI at \`${new Date().toISOString()}\``,
          parse_mode: "Markdown",
        }),
        signal: AbortSignal.timeout(5000),
      });
      const data = await res.json();
      const latency = (performance.now() - start).toFixed(1);
      if (res.ok && data.ok) {
        process.stdout.write(
          `  ${green("✓ Telegram Bot:")} Message delivered to ${chatId} (${latency} ms)\n`,
        );
      } else {
        process.stdout.write(`  ${red("✗ Telegram Bot:")} ${data.description || res.statusText}\n`);
      }
    } catch (err) {
      process.stdout.write(`  ${red("✗ Telegram Bot:")} ${err.message}\n`);
    }
  } else {
    process.stdout.write(`  ${yellow("⚠ Telegram Bot:")} Token or Chat ID missing in .env.local\n`);
  }

  try {
    const sql = getSqlClient();
    await ensureSchemas(sql);
    const start = performance.now();
    const inquiriesRes = await sql`SELECT count(*)::int AS count FROM contact_inquiries`;
    const notesRes = await sql`SELECT count(*)::int AS count FROM notes`;
    const latency = (performance.now() - start).toFixed(1);
    process.stdout.write(
      `  ${green("✓ Neon PostgreSQL:")} contact_inquiries: ${inquiriesRes[0]?.count ?? 0}, notes: ${notesRes[0]?.count ?? 0} (${latency} ms)\n`,
    );
  } catch (err) {
    process.stdout.write(`  ${red("✗ Neon PostgreSQL:")} ${err.message}\n`);
  }
};

const seedDatabaseDirect = async () => {
  process.stdout.write(`\n${cyan("Inserting seed inquiries directly into Neon PostgreSQL...")}\n`);
  const sql = getSqlClient();
  await ensureSchemas(sql);
  const pepper = (process.env.IP_HASH_PEPPER || "toolkit-fallback-pepper-0123456789abcdef").trim();

  let inserted = 0;
  for (const item of DUMMY_INQUIRIES) {
    const id = randomUUID();
    const ipHash = createHmac("sha256", pepper).update(item.subnet).digest("hex");
    const createdAt = new Date(Date.now() - item.offsetHours * 60 * 60 * 1000);
    const expiresAt = new Date(createdAt.getTime() + 90 * 24 * 60 * 60 * 1000);

    await sql`
      INSERT INTO contact_inquiries (id, name, email, message, locale, ip_hash, created_at, expires_at)
      VALUES (${id}, ${item.name}, ${item.email}, ${item.message}, ${item.locale}, ${ipHash}, ${createdAt}, ${expiresAt})
    `;
    inserted += 1;
    process.stdout.write(`  ${green("+")} [${item.locale}] ${item.name} (${item.email})\n`);
  }
  process.stdout.write(`\n${green(`Inserted ${inserted} seed inquiries.`)}\n`);
};

const solveChallengeCli = (challengeHex, salt, maxNumber) => {
  for (let n = 0; n <= maxNumber; n++) {
    const hash = createHash("sha256").update(`${salt}${n}`).digest("hex");
    if (hash === challengeHex) {
      return n;
    }
  }
  return null;
};

const seedViaApi = async (serverUrl) => {
  const target = serverUrl.replace(/\/+$/, "");
  process.stdout.write(
    `\n${cyan(`Posting seed inquiries via HTTP API to ${target}/api/contact...`)}\n`,
  );

  let succeeded = 0;
  for (const item of DUMMY_INQUIRIES) {
    try {
      const challengeRes = await fetch(`${target}/api/altcha`, {
        method: "GET",
        headers: { origin: target },
        signal: AbortSignal.timeout(6000),
      });

      if (!challengeRes.ok) {
        process.stdout.write(
          `  ${red("✗")} GET ${target}/api/altcha returned HTTP ${challengeRes.status}\n`,
        );
        break;
      }

      const ch = await challengeRes.json();
      const solvedNum = solveChallengeCli(ch.challenge, ch.salt, ch.maxnumber);
      if (solvedNum === null) {
        process.stdout.write(`  ${red("✗")} Could not solve ALTCHA challenge\n`);
        break;
      }

      const altchaToken = Buffer.from(
        JSON.stringify({
          algorithm: ch.algorithm,
          challenge: ch.challenge,
          number: solvedNum,
          salt: ch.salt,
          signature: ch.signature,
        }),
      ).toString("base64");

      const res = await fetch(`${target}/api/contact`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: target,
        },
        body: JSON.stringify({
          name: item.name,
          email: item.email,
          message: item.message,
          locale: item.locale,
          website: "",
          altcha: altchaToken,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (res.ok) {
        succeeded += 1;
        process.stdout.write(`  ${green("+")} [HTTP 201] ${item.name}\n`);
      } else {
        const text = await res.text();
        process.stdout.write(
          `  ${yellow("⚠")} [HTTP ${res.status}] ${item.name}: ${text.slice(0, 100)}\n`,
        );
      }
    } catch (err) {
      process.stdout.write(
        `  ${red("✗")} Connection error (${err.message}). Is "pnpm dev" running?\n`,
      );
      break;
    }
  }

  if (succeeded > 0) {
    process.stdout.write(
      `\n${green(`Submitted ${succeeded} inquiries via ${target}/api/contact.`)}\n`,
    );
  }
};

const unseedInquiries = async () => {
  process.stdout.write(`\n${cyan("Removing seeded dummy inquiries (@example.com)...")}\n`);
  const sql = getSqlClient();
  const deleted = await sql`
    DELETE FROM contact_inquiries
    WHERE email LIKE '%@example.com'
    RETURNING id, name, email
  `;
  process.stdout.write(
    deleted.length === 0
      ? `  ${dim("No seed inquiries found.")}\n`
      : `\n${green(`Cleaned up ${deleted.length} seeded inquiries.`)}\n`,
  );
};

const seedNotes = async () => {
  process.stdout.write(`\n${cyan("Seeding sample engineering notes into PostgreSQL...")}\n`);
  const sql = getSqlClient();
  await ensureSchemas(sql);

  let count = 0;
  for (const note of SEED_NOTES) {
    await sql`
      INSERT INTO notes (
        slug, topic, title_en, title_de, summary_en, summary_de,
        p1_en, p1_de, p2_en, p2_de, sidenote_en, sidenote_de,
        code_snippet, code_filename, code_lang, read_time_minutes,
        related_case_study_slug, published_at
      ) VALUES (
        ${note.slug}, ${note.topic}, ${note.titleEn}, ${note.titleDe}, ${note.summaryEn}, ${note.summaryDe},
        ${note.p1En}, ${note.p1De}, ${note.p2En}, ${note.p2De}, ${note.sidenoteEn}, ${note.sidenoteDe},
        ${note.codeSnippet}, ${note.codeFilename}, ${note.codeLang}, ${note.readTimeMinutes},
        ${note.relatedCaseStudySlug}, ${note.publishedAt}
      ) ON CONFLICT (slug) DO NOTHING
    `;
    count += 1;
    process.stdout.write(`  ${green("+")} ${note.slug} (${note.topic})\n`);
  }
  process.stdout.write(`\n${green(`Seeded ${count} notes (conflicts skipped).`)}\n`);
};

const unseedNotes = async () => {
  process.stdout.write(`\n${cyan("Removing seeded sample notes...")}\n`);
  const sql = getSqlClient();
  let removed = 0;
  for (const note of SEED_NOTES) {
    const res = await sql`DELETE FROM notes WHERE slug = ${note.slug} RETURNING slug`;
    removed += res.length;
  }
  process.stdout.write(`\n${green(`Removed ${removed} seeded notes.`)}\n`);
};

const cleanRedis = async () => {
  const { url, token } = normalizeRedisUrl(
    process.env.UPSTASH_REDIS_REST_URL,
    process.env.UPSTASH_REDIS_REST_TOKEN,
  );
  if (!url || !token) {
    process.stdout.write(`  ${red("✗ Error:")} Upstash Redis credentials missing in .env.local\n`);
    return;
  }

  process.stdout.write(`\n${cyan("Clearing rate-limit keys in Upstash Redis...")}\n`);
  const scanRes = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify([["KEYS", "rl:*"]]),
  });

  const scanData = await scanRes.json();
  const keys = Array.isArray(scanData[0]?.result) ? scanData[0].result : [];

  if (keys.length === 0) {
    process.stdout.write(`  ${dim("Zero rate-limit keys found (rl:*).")}\n`);
    return;
  }

  await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(keys.map((k) => ["DEL", k])),
  });

  process.stdout.write(`  ${green(`✓ Deleted ${keys.length} rate-limit keys from Redis.`)}\n`);
};

const cleanPostgresAll = async () => {
  process.stdout.write(`\n${cyan("Purging contact_inquiries and notes tables...")}\n`);
  const sql = getSqlClient();
  const delInq = await sql`DELETE FROM contact_inquiries RETURNING id`;
  const delNotes = await sql`DELETE FROM notes RETURNING id`;
  process.stdout.write(
    `  ${green(`✓ Purged ${delInq.length} inquiries and ${delNotes.length} notes.`)}\n`,
  );
};

const main = async () => {
  const rl = readline.createInterface({ input, output });

  try {
    while (true) {
      process.stdout.write(`\n${bold("==================================================")}\n`);
      process.stdout.write(` ${bold(cyan("JamesHenderson.systems-V2 — Operator Toolkit"))} \n`);
      process.stdout.write(`${bold("==================================================")}\n`);
      process.stdout.write("  1) Test Services & Sync DB Schemas\n");
      process.stdout.write("  2) Seed Dummy Inquiries (Direct PostgreSQL)\n");
      process.stdout.write("  3) Seed Dummy Inquiries (via POST /api/contact)\n");
      process.stdout.write("  4) Unseed Dummy Inquiries (@example.com)\n");
      process.stdout.write("  5) Seed Sample Engineering Notes (5 bilingual notes)\n");
      process.stdout.write("  6) Unseed Sample Engineering Notes\n");
      process.stdout.write("  7) Clear Redis Rate Limits (rl:*)\n");
      process.stdout.write("  8) Clean All (Redis + PostgreSQL inquiries & notes)\n");
      process.stdout.write("  9) Exit\n");

      const answer = (await rl.question(`\n${bold("Select an option [1-9]: ")}`)).trim();

      if (answer === "1") {
        await testServices();
      } else if (answer === "2") {
        await seedDatabaseDirect();
      } else if (answer === "3") {
        const urlInput = (
          await rl.question("Local server origin [default: http://localhost:3000]: ")
        ).trim();
        await seedViaApi(urlInput || "http://localhost:3000");
      } else if (answer === "4") {
        await unseedInquiries();
      } else if (answer === "5") {
        await seedNotes();
      } else if (answer === "6") {
        await unseedNotes();
      } else if (answer === "7") {
        await cleanRedis();
      } else if (answer === "8") {
        const confirm = (
          await rl.question(
            `${yellow("Delete ALL Redis rate limits, ALL inquiries, AND ALL notes? [yes/N]: ")}`,
          )
        )
          .trim()
          .toLowerCase();
        if (confirm === "yes") {
          await cleanRedis();
          await cleanPostgresAll();
        } else {
          process.stdout.write(`  ${dim("Cancelled.")}\n`);
        }
      } else if (answer === "9" || answer === "q" || answer === "exit") {
        process.stdout.write(`\n${dim("Exiting toolkit.")}\n\n`);
        break;
      } else {
        process.stdout.write(`  ${red("Invalid choice. Enter 1-9.")}\n`);
      }
    }
  } finally {
    rl.close();
  }
};

void main();
