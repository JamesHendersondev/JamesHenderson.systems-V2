import type { CaseStudySlug } from "@/server/contracts";

export interface FeaturedProject {
  readonly index: string;
  readonly slug: CaseStudySlug;
  readonly name: string;
  readonly repoUrl: string;
  readonly platePath: string;
  readonly domain: "auth-edge" | "backend" | "cli" | "web";
  readonly stackSummary: string;
  readonly testSummary: string;
}

export const featuredProjects: readonly FeaturedProject[] = [
  {
    index: "01",
    slug: "axiom-auth",
    name: "Axiom Auth",
    repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
    platePath: "/images/plates/axiom-auth-model.webp",
    domain: "auth-edge",
    stackSummary: "Cloudflare Workers · Hono · Fastify · Drizzle · ClickHouse",
    testSummary: "149 specs",
  },
  {
    index: "02",
    slug: "sonderix-core",
    name: "Sonderix Core",
    repoUrl: "https://github.com/JamesHendersondev/Sonderix-backend",
    platePath: "/images/plates/sonderix-core-model.webp",
    domain: "backend",
    stackSummary: "Node · Express v5 · Prisma v7 · Redis · BullMQ",
    testSummary: "187 specs",
  },
  {
    index: "03",
    slug: "ai-commit",
    name: "ai-commit",
    repoUrl: "https://github.com/JamesHendersondev/ai-commit-generator",
    platePath: "/images/plates/ai-commit-cli-model.webp",
    domain: "cli",
    stackSummary: "TypeScript · Ollama · Gemini · Commander · Zod",
    testSummary: "29 specs",
  },
  {
    index: "04",
    slug: "james-systems",
    name: "JamesHenderson.systems V1",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems",
    platePath: "/images/plates/james-systems-monorepo-model.webp",
    domain: "web",
    stackSummary: "Next.js 16 · Turborepo · Hono · Drizzle · Tailwind v4",
    testSummary: "28 specs + 5 E2E",
  },
  {
    index: "05",
    slug: "james-systems-v2",
    name: "JamesHenderson.systems V2",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems-V2",
    platePath: "/images/plates/james-systems-v2-model.webp",
    domain: "web",
    stackSummary: "Next.js 16 · OpenNext · Neon Postgres · Tailwind v4 · Upstash",
    testSummary: "52 specs + 21 E2E",
  },
] as const;
