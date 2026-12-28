import type { SupportedCodeLang } from "@/components/ui/code-block";
import { type FeaturedProject, featuredProjects } from "@/config/projects";
import type { CaseStudySlug } from "@/server/contracts";

export type StudyI18nKey =
  | "axiomAuth"
  | "sonderixCore"
  | "aiCommit"
  | "jamesSystems"
  | "jamesSystemsV2";

export type SchematicKind =
  | "auth-gate"
  | "outbox-relay"
  | "commit-pipeline"
  | "monorepo-topology"
  | "unified-worker";

export interface VerifiedFileLink {
  readonly label: string;
  readonly path: string;
  readonly href: string;
}

export interface CaseStudyEntry {
  readonly project: FeaturedProject;
  readonly i18nKey: StudyI18nKey;
  readonly year: string;
  readonly schematic: SchematicKind;
  readonly verifyCommands: string;
  readonly ciMissingNote: boolean;
  readonly keyFiles: readonly VerifiedFileLink[];
  readonly codeSnippet: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
  };
}

const requireProject = (slug: CaseStudySlug): FeaturedProject => {
  const found = featuredProjects.find((project) => project.slug === slug);
  if (found === undefined) {
    throw new Error(`Missing featured project config for slug: ${slug}`);
  }
  return found;
};

export const CASE_STUDIES: readonly CaseStudyEntry[] = [
  {
    project: requireProject("axiom-auth"),
    i18nKey: "axiomAuth",
    year: "2026",
    schematic: "auth-gate",
    ciMissingNote: true,
    verifyCommands: `git clone https://github.com/JamesHendersondev/axiom-auth.git && cd axiom-auth
pnpm install
# Note: requires Postgres + Redis (tests/global-setup.ts truncates & flushes)
pnpm exec vitest run                           # 52 files / 145 specs
pnpm --filter @axiom/console exec vitest run   # 1 UI file / 2 specs
pnpm dep:check && pnpm typecheck && pnpm lint && pnpm knip`,
    keyFiles: [
      {
        label: "Redis Lua scripts",
        path: "packages/core/src/infrastructure/redis/utils/scripts.ts",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/packages/core/src/infrastructure/redis/utils/scripts.ts",
      },
      {
        label: "Stream consumer (tracked ACK caveat)",
        path: "packages/core/src/infrastructure/redis/messaging/stream.consumer.ts",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/packages/core/src/infrastructure/redis/messaging/stream.consumer.ts",
      },
      {
        label: "Ed25519 KMS rotation",
        path: "packages/core/src/crypto/key.service.ts",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/packages/core/src/crypto/key.service.ts",
      },
      {
        label: "Isolate boundary rules",
        path: ".dependency-cruiser.js",
        href: "https://github.com/JamesHendersondev/axiom-auth/blob/main/.dependency-cruiser.js",
      },
    ],
    codeSnippet: {
      filename: "refresh-rotate.ts",
      lang: "typescript",
      code: `const GET_AND_DEL_LUA = \`
  local val = redis.call("GET", KEYS[1])
  if val then
    redis.call("DEL", KEYS[1])
  end
  return val
\`;

const consumeRefreshToken = async (redis: RedisClient, tokenKey: string) => {
  const record = await redis.eval(GET_AND_DEL_LUA, [tokenKey]);
  if (!record) return null; // Replay or expired token fails closed
  return record;
};`,
    },
  },
  {
    project: requireProject("sonderix-core"),
    i18nKey: "sonderixCore",
    year: "2026",
    schematic: "outbox-relay",
    ciMissingNote: false,
    verifyCommands: `git clone https://github.com/JamesHendersondev/Sonderix-backend.git && cd Sonderix-backend
pnpm install
pnpm db:generate && pnpm db:migrate:deploy
pnpm test          # 32 files / 187 specs (requires Postgres 16 + Redis 7)
pnpm verify        # lint + knip + format + typecheck + coverage + build`,
    keyFiles: [
      {
        label: "CI workflow",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "Outbox relay worker",
        path: "src/workers/cache-invalidation.worker.ts",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/src/workers/cache-invalidation.worker.ts",
      },
      {
        label: "Redis circuit breaker",
        path: "src/lib/circuit-breaker.ts",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/src/lib/circuit-breaker.ts",
      },
      {
        label: "Prisma schema (8 models)",
        path: "prisma/schema.prisma",
        href: "https://github.com/JamesHendersondev/Sonderix-backend/blob/main/prisma/schema.prisma",
      },
    ],
    codeSnippet: {
      filename: "update-with-outbox.ts",
      lang: "typescript",
      code: `await prisma.$transaction(async (tx) => {
  const updated = await tx.user.update({
    where: { id: userId },
    data: patch,
  });

  await tx.cacheInvalidationEvent.create({
    data: {
      key: \`user:\${updated.id}\`,
      status: "PENDING",
    },
  });
});
// Relay executes Redis DEL strictly after commit (at-least-once; DEL is idempotent on retry).`,
    },
  },
  {
    project: requireProject("ai-commit"),
    i18nKey: "aiCommit",
    year: "2026",
    schematic: "commit-pipeline",
    ciMissingNote: false,
    verifyCommands: `git clone https://github.com/JamesHendersondev/ai-commit-generator.git && cd ai-commit-generator
pnpm install
pnpm test                              # 9 files / 29 specs (temp git repos)
pnpm typecheck && pnpm exec biome check . && pnpm build`,
    keyFiles: [
      {
        label: "CI workflow (Node 22 & 24)",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "6-pattern secret redactor",
        path: "src/core/redact.ts",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/src/core/redact.ts",
      },
      {
        label: "write-tree tamper guard",
        path: "src/commands/commit.ts",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/src/commands/commit.ts",
      },
      {
        label: "NUL-delimited Git wrapper",
        path: "src/infrastructure/git.ts",
        href: "https://github.com/JamesHendersondev/ai-commit-generator/blob/main/src/infrastructure/git.ts",
      },
    ],
    codeSnippet: {
      filename: "safe-commit.ts",
      lang: "typescript",
      code: `const beforeTree = await runGit(["write-tree"]);
const message = await generateCommitMessage(redactSecrets(stagedDiff));
const afterTree = await runGit(["write-tree"]);

if (beforeTree !== afterTree) {
  throw new Error("Staged index changed during inference; aborting commit.");
}

await runGit(["commit", "-F", "-"], { stdin: message });`,
    },
  },
  {
    project: requireProject("james-systems"),
    i18nKey: "jamesSystems",
    year: "2026",
    schematic: "monorepo-topology",
    ciMissingNote: false,
    verifyCommands: `git clone https://github.com/JamesHendersondev/JamesHenderson.systems.git && cd JamesHenderson.systems
pnpm install
pnpm verify:ci                                  # 7 Vitest files / 28 specs + static gates
pnpm exec playwright test --project=chromium    # 5 E2E checks`,
    keyFiles: [
      {
        label: "CI workflow (7-layer gate)",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "PASETO v4 middleware",
        path: "apps/api/src/middleware/paseto.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/apps/api/src/middleware/paseto.ts",
      },
      {
        label: "Rate limiter (with Map fallback)",
        path: "apps/api/src/services/rate-limiter.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/apps/api/src/services/rate-limiter.ts",
      },
      {
        label: "Playwright E2E",
        path: "e2e/portfolio.spec.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems/blob/main/e2e/portfolio.spec.ts",
      },
    ],
    codeSnippet: {
      filename: "paseto.ts",
      lang: "typescript",
      code: `const publicKeyHex = c.env?.ED25519_PUBLIC_KEY ?? process.env.ED25519_PUBLIC_KEY;

if (!publicKeyHex) {
  return c.json(
    toProblemDetails(
      new AppError(500, "INTERNAL_SERVER_ERROR", "Authentication service key is not configured."),
      c.req.path,
    ),
    500,
  );
}

const rawToken = authHeader.slice(7);
const { payloadBytes, signatureBytes, paeBytes } = parseTokenParts(rawToken);
await verifyEd25519(publicKeyHex, signatureBytes, paeBytes);

const payload = JSON.parse(new TextDecoder().decode(payloadBytes)) as PasetoPayload;
validateExpiration(payload.exp);
c.set("auth", payload);
await next();`,
    },
  },
  {
    project: requireProject("james-systems-v2"),
    i18nKey: "jamesSystemsV2",
    year: "2026",
    schematic: "unified-worker",
    ciMissingNote: false,
    verifyCommands: `git clone https://github.com/JamesHendersondev/JamesHenderson.systems-V2.git && cd JamesHenderson.systems-V2
pnpm install
pnpm verify && pnpm exec secretlint "**/*"      # 12 unit files / 54 specs + static gates
pnpm test:e2e                                   # 30 Playwright + axe-core checks (light & dark)
pnpm smoke:staging https://web.jameshenderson.workers.dev`,
    keyFiles: [
      {
        label: "CI workflow",
        path: ".github/workflows/ci.yml",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/.github/workflows/ci.yml",
      },
      {
        label: "ALTCHA PoW + Redis SET NX burn",
        path: "src/server/security/altcha.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/src/server/security/altcha.ts",
      },
      {
        label: "Session HMAC + timingSafeEqual",
        path: "src/server/security/session.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/src/server/security/session.ts",
      },
      {
        label: "Fail-closed Redis rate limiter",
        path: "src/server/security/rate-limiter.ts",
        href: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2/blob/main/src/server/security/rate-limiter.ts",
      },
    ],
    codeSnippet: {
      filename: "session.ts",
      lang: "typescript",
      code: `export const resolveAuthSecrets = (overrides?: Partial<AuthSecrets>): AuthSecrets => {
  const env = getServerEnv();
  const passkey = (overrides?.passkey ?? env?.ADMIN_PASSKEY)?.trim();
  const sessionSecret = (overrides?.sessionSecret ?? env?.ADMIN_SESSION_SECRET)?.trim();

  if (!passkey || !sessionSecret) {
    throw new AppError("ADMIN_PASSKEY or ADMIN_SESSION_SECRET is missing", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is incomplete.",
    });
  }

  if (passkey === sessionSecret) {
    throw new AppError("ADMIN_SESSION_SECRET must differ from ADMIN_PASSKEY", {
      status: 500,
      code: "AUTH_CONFIG_ERROR",
      publicDetail: "Authentication configuration is invalid.",
    });
  }

  return { passkey, sessionSecret };
};`,
    },
  },
] as const;

export const getCaseStudyBySlug = (slug: string): CaseStudyEntry | null =>
  CASE_STUDIES.find((entry) => entry.project.slug === slug) ?? null;

export const getAdjacentCaseStudies = (
  slug: CaseStudySlug,
): { readonly prev: CaseStudyEntry; readonly next: CaseStudyEntry } => {
  const index = CASE_STUDIES.findIndex((entry) => entry.project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const total = CASE_STUDIES.length;
  const prev = CASE_STUDIES[(safeIndex - 1 + total) % total];
  const next = CASE_STUDIES[(safeIndex + 1) % total];
  if (prev === undefined || next === undefined) {
    throw new Error("CASE_STUDIES must contain at least one entry.");
  }
  return { prev, next };
};
