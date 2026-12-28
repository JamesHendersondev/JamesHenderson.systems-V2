import type { CaseStudySlug } from "@/server/contracts";

export type ProjectStatusKey =
  | "activeDev"
  | "referenceBuild"
  | "releasedCli"
  | "archivedLive"
  | "liveSite";

export interface FeaturedProject {
  readonly index: string;
  readonly slug: CaseStudySlug;
  readonly name: string;
  readonly repoUrl: string;
  readonly liveUrl: string | null;
  readonly platePath: string;
  readonly domain: "auth-edge" | "backend" | "cli" | "web";
  readonly statusKey: ProjectStatusKey;
  readonly licenseLabel: string;
  readonly stackSummary: string;
  readonly testSummary: string;
}

export const featuredProjects: readonly FeaturedProject[] = [
  {
    index: "01",
    slug: "axiom-auth",
    name: "Axiom Auth",
    repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
    liveUrl: null,
    platePath: "/images/plates/axiom-auth-model.webp",
    domain: "auth-edge",
    statusKey: "activeDev",
    licenseLabel: "No LICENSE file",
    stackSummary: "Cloudflare Workers · Hono · Fastify · Drizzle · ClickHouse",
    testSummary: "53 suites · 147 specs",
  },
  {
    index: "02",
    slug: "sonderix-core",
    name: "Sonderix Core",
    repoUrl: "https://github.com/JamesHendersondev/Sonderix-backend",
    liveUrl: null,
    platePath: "/images/plates/sonderix-core-model.webp",
    domain: "backend",
    statusKey: "referenceBuild",
    licenseLabel: "Proprietary",
    stackSummary: "Node.js · Express v5 · Prisma v7 · Redis · BullMQ",
    testSummary: "32 suites · 187 specs",
  },
  {
    index: "03",
    slug: "ai-commit",
    name: "ai-commit",
    repoUrl: "https://github.com/JamesHendersondev/ai-commit-generator",
    liveUrl: null,
    platePath: "/images/plates/ai-commit-cli-model.webp",
    domain: "cli",
    statusKey: "releasedCli",
    licenseLabel: "MIT",
    stackSummary: "TypeScript · Ollama · Gemini · Commander · Zod",
    testSummary: "9 suites · 29 specs",
  },
  {
    index: "04",
    slug: "james-systems",
    name: "JamesHenderson.systems V1",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems",
    liveUrl: "https://web-v1.jameshenderson.workers.dev/",
    platePath: "/images/plates/james-systems-monorepo-model.webp",
    domain: "web",
    statusKey: "archivedLive",
    licenseLabel: "MIT",
    stackSummary: "Next.js 16 · Turborepo · Hono v4 · Drizzle · Tailwind v4",
    testSummary: "7 suites · 28 specs",
  },
  {
    index: "05",
    slug: "james-systems-v2",
    name: "JamesHenderson.systems V2",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2",
    liveUrl: "https://web.jameshenderson.workers.dev/",
    platePath: "/images/plates/james-systems-v2-model.webp",
    domain: "web",
    statusKey: "liveSite",
    licenseLabel: "MIT",
    stackSummary: "Next.js 16 · OpenNext · Drizzle · Neon · Upstash · Tailwind v4",
    testSummary: "54 specs · 30 E2E",
  },
] as const;
