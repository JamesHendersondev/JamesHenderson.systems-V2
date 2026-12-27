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
    const start = performance.now();
    const result = await sql`SELECT count(*)::int AS count FROM contact_inquiries`;
    const latency = (performance.now() - start).toFixed(1);
    process.stdout.write(
      `  ${green("✓ Neon PostgreSQL:")} Table contact_inquiries accessible, ${result[0]?.count ?? 0} rows (${latency} ms)\n`,
    );
  } catch (err) {
    process.stdout.write(`  ${red("✗ Neon PostgreSQL:")} ${err.message}\n`);
  }
};

const seedDatabaseDirect = async () => {
  process.stdout.write(`\n${cyan("Inserting seed inquiries directly into Neon PostgreSQL...")}\n`);
  const sql = getSqlClient();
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

  process.stdout.write(
    `\n${green(`Successfully inserted ${inserted} seed inquiries into contact_inquiries.`)}\n`,
  );
  process.stdout.write(`${dim("Open /admin and /admin/leads to inspect them live.")}\n`);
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
      `\n${green(`Successfully submitted ${succeeded} inquiries via ${target}/api/contact.`)}\n`,
    );
  }
};

const unseedData = async () => {
  process.stdout.write(`\n${cyan("Removing seeded dummy inquiries (@example.com)...")}\n`);
  const sql = getSqlClient();
  const deleted = await sql`
    DELETE FROM contact_inquiries
    WHERE email LIKE '%@example.com'
    RETURNING id, name, email
  `;

  if (deleted.length === 0) {
    process.stdout.write(`  ${dim("No seed records matching '%@example.com' were found.")}\n`);
  } else {
    for (const row of deleted) {
      process.stdout.write(`  ${red("-")} Removed: ${row.name} (${row.email})\n`);
    }
    process.stdout.write(`\n${green(`Cleaned up ${deleted.length} seeded inquiries.`)}\n`);
  }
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

  process.stdout.write(`\n${cyan("Scanning and clearing rate-limit keys in Upstash Redis...")}\n`);
  const scanRes = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify([["KEYS", "rl:*"]]),
  });

  const scanData = await scanRes.json();
  const keys = Array.isArray(scanData[0]?.result) ? scanData[0].result : [];

  if (keys.length === 0) {
    process.stdout.write(
      `  ${dim("Zero rate-limit keys found (rl:*). Redis is already clean.")}\n`,
    );
    return;
  }

  const pipeline = keys.map((k) => ["DEL", k]);
  await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(pipeline),
  });

  process.stdout.write(`  ${green(`✓ Deleted ${keys.length} rate-limit keys from Redis.`)}\n`);
};

const cleanPostgres = async () => {
  process.stdout.write(`\n${cyan("Purging all records from table contact_inquiries...")}\n`);
  const sql = getSqlClient();
  const deleted = await sql`DELETE FROM contact_inquiries RETURNING id`;
  process.stdout.write(
    `  ${green(`✓ Truncated contact_inquiries (${deleted.length} records purged).`)}\n`,
  );
};

const main = async () => {
  const rl = readline.createInterface({ input, output });

  try {
    while (true) {
      process.stdout.write(`\n${bold("==================================================")}\n`);
      process.stdout.write(` ${bold(cyan("JamesHenderson.systems-V2 — Operator Toolkit"))} \n`);
      process.stdout.write(`${bold("==================================================")}\n`);
      process.stdout.write(" 1) Test Services (Redis, Telegram, PostgreSQL)\n");
      process.stdout.write(" 2) Seed Dummy Inquiries (Direct PostgreSQL insert)\n");
      process.stdout.write(" 3) Seed Dummy Inquiries (via POST /api/contact)\n");
      process.stdout.write(" 4) Unseed Dummy Inquiries (remove @example.com rows)\n");
      process.stdout.write(" 5) Clear Redis Rate Limits (delete rl:* keys)\n");
      process.stdout.write(" 6) Wipe All Inquiries (truncate contact_inquiries)\n");
      process.stdout.write(" 7) Clean All (Redis rate limits + PostgreSQL table)\n");
      process.stdout.write(" 8) Exit\n");

      const answer = (await rl.question(`\n${bold("Select an option [1-8]: ")}`)).trim();

      if (answer === "1") {
        await testServices();
      } else if (answer === "2") {
        await seedDatabaseDirect();
      } else if (answer === "3") {
        const urlInput = (
          await rl.question(`Local server origin [default: http://localhost:3000]: `)
        ).trim();
        await seedViaApi(urlInput || "http://localhost:3000");
      } else if (answer === "4") {
        await unseedData();
      } else if (answer === "5") {
        await cleanRedis();
      } else if (answer === "6") {
        const confirm = (
          await rl.question(`${yellow("Are you sure you want to delete ALL inquiries? [yes/N]: ")}`)
        )
          .trim()
          .toLowerCase();
        if (confirm === "yes") {
          await cleanPostgres();
        } else {
          process.stdout.write(`  ${dim("Cancelled.")}\n`);
        }
      } else if (answer === "7") {
        const confirm = (
          await rl.question(
            `${yellow("Are you sure you want to clean BOTH Redis keys and ALL inquiries? [yes/N]: ")}`,
          )
        )
          .trim()
          .toLowerCase();
        if (confirm === "yes") {
          await cleanRedis();
          await cleanPostgres();
        } else {
          process.stdout.write(`  ${dim("Cancelled.")}\n`);
        }
      } else if (answer === "8" || answer === "q" || answer === "exit") {
        process.stdout.write(`\n${dim("Exiting toolkit. Keep building calm systems.")}\n\n`);
        break;
      } else {
        process.stdout.write(
          `  ${red("Invalid choice. Please enter a number between 1 and 8.")}\n`,
        );
      }
    }
  } finally {
    rl.close();
  }
};

void main();
