import type { FeaturedProject } from "@/config/projects";

export const WORK_FILTER_DOMAINS = ["all", "auth-edge", "backend", "cli", "web"] as const;
export type WorkFilterDomain = (typeof WORK_FILTER_DOMAINS)[number];

const DOMAIN_SET = new Set<string>(WORK_FILTER_DOMAINS);

export const parseWorkFilterDomain = (
  raw: string | readonly string[] | undefined,
): WorkFilterDomain => {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const normalized = typeof first === "string" ? first.trim().toLowerCase() : "";
  return DOMAIN_SET.has(normalized) ? (normalized as WorkFilterDomain) : "all";
};

export const filterProjectsByDomain = (
  projects: readonly FeaturedProject[],
  domain: WorkFilterDomain,
): readonly FeaturedProject[] =>
  domain === "all" ? projects : projects.filter((project) => project.domain === domain);
