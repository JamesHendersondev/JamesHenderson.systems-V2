import type { SupportedCodeLang } from "@/components/ui/code-block";
import { type FeaturedProject, featuredProjects } from "@/config/projects";
import rawSnippets from "@/features/work/data/case-study-snippets.json";
import rawHighlights from "@/generated/case-study-highlights.json";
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
  readonly verifyCommandsHtml: string;
  readonly ciMissingNote: boolean;
  readonly keyFiles: readonly VerifiedFileLink[];
  readonly codeSnippet: {
    readonly filename: string;
    readonly lang: SupportedCodeLang;
    readonly code: string;
    readonly prehighlightedHtml: string;
  };
}

const SUPPORTED_LANG_SET = new Set<string>(["typescript", "tsx", "bash", "json", "sql", "yaml"]);

const toSupportedLang = (raw: string): SupportedCodeLang =>
  SUPPORTED_LANG_SET.has(raw) ? (raw as SupportedCodeLang) : "typescript";

const requireProject = (slug: CaseStudySlug): FeaturedProject => {
  const found = featuredProjects.find((project) => project.slug === slug);
  if (found === undefined) {
    throw new Error(`Missing featured project config for slug: ${slug}`);
  }
  return found;
};

const getSnippetBundle = (slug: CaseStudySlug) => {
  const snippet = rawSnippets[slug];
  const highlighted = rawHighlights[slug];
  return {
    verifyCommands: snippet.verify.code,
    verifyCommandsHtml: highlighted.verify,
    codeSnippet: {
      filename: snippet.failure.filename,
      lang: toSupportedLang(snippet.failure.lang),
      code: snippet.failure.code,
      prehighlightedHtml: highlighted.failure,
    },
  };
};

export const CASE_STUDIES: readonly CaseStudyEntry[] = [
  {
    project: requireProject("axiom-auth"),
    i18nKey: "axiomAuth",
    year: "2026",
    schematic: "auth-gate",
    ciMissingNote: true,
    ...getSnippetBundle("axiom-auth"),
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
  },
  {
    project: requireProject("sonderix-core"),
    i18nKey: "sonderixCore",
    year: "2026",
    schematic: "outbox-relay",
    ciMissingNote: false,
    ...getSnippetBundle("sonderix-core"),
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
  },
  {
    project: requireProject("ai-commit"),
    i18nKey: "aiCommit",
    year: "2026",
    schematic: "commit-pipeline",
    ciMissingNote: false,
    ...getSnippetBundle("ai-commit"),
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
  },
  {
    project: requireProject("james-systems"),
    i18nKey: "jamesSystems",
    year: "2026",
    schematic: "monorepo-topology",
    ciMissingNote: false,
    ...getSnippetBundle("james-systems"),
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
  },
  {
    project: requireProject("james-systems-v2"),
    i18nKey: "jamesSystemsV2",
    year: "2026",
    schematic: "unified-worker",
    ciMissingNote: false,
    ...getSnippetBundle("james-systems-v2"),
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
