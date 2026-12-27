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
    expect(filterProjectsByDomain(featuredProjects, "all")).toHaveLength(4);
    expect(filterProjectsByDomain(featuredProjects, "cli").map((p) => p.slug)).toEqual([
      "ai-commit",
    ]);
    expect(filterProjectsByDomain(featuredProjects, "web").map((p) => p.slug)).toEqual([
      "james-systems",
    ]);
  });
});

describe("work/data/case-studies", () => {
  it("maps all four slugs, verifies plate assets exist (incl. V1 evolution plate), and loops prev/next", () => {
    expect(CASE_STUDIES).toHaveLength(4);

    for (const entry of CASE_STUDIES) {
      const relative = entry.project.platePath.replace(/^\//, "");
      expect(
        existsSync(path.join(PUBLIC_ROOT, relative)),
        `Missing plate asset: ${entry.project.platePath}`,
      ).toBe(true);

      if (entry.evolutionPlatePath !== null) {
        const evoRelative = entry.evolutionPlatePath.replace(/^\//, "");
        expect(
          existsSync(path.join(PUBLIC_ROOT, evoRelative)),
          `Missing evolution plate asset: ${entry.evolutionPlatePath}`,
        ).toBe(true);
      }
    }

    expect(getCaseStudyBySlug("axiom-auth")?.i18nKey).toBe("axiomAuth");
    expect(getCaseStudyBySlug("james-systems")?.i18nKey).toBe("jamesSystems");
    expect(getCaseStudyBySlug("james-systems-v2")).toBeNull();

    const firstAdj = getAdjacentCaseStudies("axiom-auth");
    expect(firstAdj.prev.project.slug).toBe("james-systems");
    expect(firstAdj.next.project.slug).toBe("sonderix-core");

    const lastAdj = getAdjacentCaseStudies("james-systems");
    expect(lastAdj.prev.project.slug).toBe("ai-commit");
    expect(lastAdj.next.project.slug).toBe("axiom-auth");
  });
});
