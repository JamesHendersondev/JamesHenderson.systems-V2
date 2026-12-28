import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { featuredProjects } from "@/config/projects";
import {
  CASE_STUDIES,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
} from "@/features/work/data/case-studies";
import { filterProjectsByDomain, parseWorkFilterDomain } from "@/features/work/lib/work-filter";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../public");

describe("work/lib/work-filter", () => {
  it("parses valid domain query params and falls back safely to all", () => {
    expect(parseWorkFilterDomain("backend")).toBe("backend");
    expect(parseWorkFilterDomain(["AUTH-EDGE", "cli"])).toBe("auth-edge");
    expect(parseWorkFilterDomain("invalid-domain")).toBe("all");
    expect(parseWorkFilterDomain(undefined)).toBe("all");
  });

  it("filters featuredProjects immutably by domain", () => {
    expect(filterProjectsByDomain(featuredProjects, "all")).toHaveLength(5);
    expect(filterProjectsByDomain(featuredProjects, "cli").map((p) => p.slug)).toEqual([
      "ai-commit",
    ]);
    expect(filterProjectsByDomain(featuredProjects, "web").map((p) => p.slug)).toEqual([
      "james-systems",
      "james-systems-v2",
    ]);
  });
});

describe("work/data/case-studies", () => {
  it("maps all five slugs, verifies plate assets exist, and loops prev/next", () => {
    expect(CASE_STUDIES).toHaveLength(5);

    for (const entry of CASE_STUDIES) {
      const relative = entry.project.platePath.replace(/^\//, "");
      expect(
        existsSync(path.join(PUBLIC_ROOT, relative)),
        `Missing plate asset: ${entry.project.platePath}`,
      ).toBe(true);
    }

    expect(getCaseStudyBySlug("axiom-auth")?.i18nKey).toBe("axiomAuth");
    expect(getCaseStudyBySlug("james-systems")?.i18nKey).toBe("jamesSystems");
    expect(getCaseStudyBySlug("james-systems-v2")?.i18nKey).toBe("jamesSystemsV2");
    expect(getCaseStudyBySlug("does-not-exist")).toBeNull();

    const firstAdj = getAdjacentCaseStudies("axiom-auth");
    expect(firstAdj.prev.project.slug).toBe("james-systems-v2");
    expect(firstAdj.next.project.slug).toBe("sonderix-core");

    const lastAdj = getAdjacentCaseStudies("james-systems-v2");
    expect(lastAdj.prev.project.slug).toBe("james-systems");
    expect(lastAdj.next.project.slug).toBe("axiom-auth");
  });
});
