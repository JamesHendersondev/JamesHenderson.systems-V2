import type { SupportedCodeLang } from "@/components/ui/code-block";
import type { CaseStudySlug, NoteTopic } from "@/server/contracts";

export type NoteI18nKey =
  | "outboxCacheRace"
  | "pasetoClockSkew"
  | "v8IsolateStreaming"
  | "argon2idMemoryBounds"
  | "dpopAtomicNonce";

export interface LabNoteEntry {
  readonly id: string;
  readonly slug: string;
  readonly i18nKey: NoteI18nKey;
  readonly topic: NoteTopic;
  readonly publishedAt: string;
  readonly readTimeMinutes: number;
  readonly relatedCaseStudySlug: CaseStudySlug;
  readonly codeSnippet: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
  };
}

export const LAB_NOTES: readonly LabNoteEntry[] = [
  {
    id: "01",
    slug: "outbox-cache-race",
    i18nKey: "outboxCacheRace",
    topic: "distributed-systems",
    publishedAt: "2026-10-14",
    readTimeMinutes: 6,
    relatedCaseStudySlug: "sonderix-core",
    codeSnippet: {
      filename: "outbox-relay.ts",
      lang: "typescript",
      code: `const pending = await db.query.outboxEvents.findMany({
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
  },
  {
    id: "02",
    slug: "paseto-clock-skew",
    i18nKey: "pasetoClockSkew",
    topic: "cryptography",
    publishedAt: "2026-11-02",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    codeSnippet: {
      filename: "verify-window.ts",
      lang: "typescript",
      code: `const MAX_NBF_SKEW_MS = 15_000;

export const isWithinValidityWindow = (
  nbfMs: number,
  expMs: number,
  nowMs: number,
): boolean => nowMs + MAX_NBF_SKEW_MS >= nbfMs && nowMs < expMs;`,
    },
  },
  {
    id: "03",
    slug: "v8-isolate-streaming",
    i18nKey: "v8IsolateStreaming",
    topic: "edge-runtime",
    publishedAt: "2026-11-19",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    codeSnippet: {
      filename: "stream-jsonl.ts",
      lang: "typescript",
      code: `const encoder = new TextEncoder();
const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
const writer = writable.getWriter();

const pump = async (cursor: string | null) => {
  let next = cursor;
  while (true) {
    const rows = await fetchBatch(next, 200);
    if (rows.length === 0) break;
    for (const row of rows) {
      await writer.write(encoder.encode(\`\${JSON.stringify(row)}\\n\`));
    }
    next = rows.at(-1)?.id ?? null;
  }
  await writer.close();
};`,
    },
  },
  {
    id: "04",
    slug: "argon2id-memory-bounds",
    i18nKey: "argon2idMemoryBounds",
    topic: "security",
    publishedAt: "2026-12-03",
    readTimeMinutes: 4,
    relatedCaseStudySlug: "axiom-auth",
    codeSnippet: {
      filename: "password-guard.ts",
      lang: "typescript",
      code: `const MAX_PASSWORD_BYTES = 1024;
const textEncoder = new TextEncoder();

export const assertPasswordByteBudget = (password: string): void => {
  if (textEncoder.encode(password).byteLength > MAX_PASSWORD_BYTES) {
    throw new Error("Password exceeds maximum allowed byte length.");
  }
};`,
    },
  },
  {
    id: "05",
    slug: "dpop-atomic-nonce",
    i18nKey: "dpopAtomicNonce",
    topic: "cryptography",
    publishedAt: "2026-12-18",
    readTimeMinutes: 5,
    relatedCaseStudySlug: "axiom-auth",
    codeSnippet: {
      filename: "consume-nonce.ts",
      lang: "typescript",
      code: `const CONSUME_ONCE_LUA = \`
  local val = redis.call("GET", KEYS[1])
  if val then
    redis.call("DEL", KEYS[1])
  end
  return val
\`;`,
    },
  },
] as const;

export const getNoteBySlug = (slug: string): LabNoteEntry | null =>
  LAB_NOTES.find((note) => note.slug === slug) ?? null;
