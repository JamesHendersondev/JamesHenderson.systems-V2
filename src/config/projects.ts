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
    stackSummary: "Cloudflare Workers · Hono · Postgres",
    testSummary: "147 specs (re-verify in CI before launch)",
  },
  {
    index: "02",
    slug: "sonderix-core",
    name: "Sonderix Core",
    repoUrl: "https://github.com/JamesHendersondev/Sonderix-backend",
    platePath: "/images/plates/sonderix-core-model.webp",
    domain: "backend",
    stackSummary: "Node · Express · Prisma · Redis",
    testSummary: "187 specs (re-verify in CI before launch)",
  },
  {
    index: "03",
    slug: "ai-commit",
    name: "ai-commit",
    repoUrl: "https://github.com/JamesHendersondev/ai-commit-generator",
    platePath: "/images/plates/ai-commit-cli-model.webp",
    domain: "cli",
    stackSummary: "TypeScript · Ollama · Commander",
    testSummary: "29 specs (re-verify in CI before launch)",
  },
  {
    index: "04",
    slug: "james-systems",
    name: "JamesHenderson.systems",
    repoUrl: "https://github.com/JamesHendersondev/JamesHenderson.systems",
    platePath: "/images/plates/james-systems-monorepo-model.webp",
    domain: "web",
    stackSummary: "Next.js · Hono · Drizzle · Tailwind",
    testSummary: "28 specs (re-verify in CI before launch)",
  },
] as const;
