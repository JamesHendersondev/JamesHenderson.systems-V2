import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildAlternates,
  buildCreativeWorkJsonLd,
  buildLocalizedPath,
  buildPageOpenGraph,
  buildPersonWebsiteJsonLd,
  buildTechArticleJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("lib/seo", () => {
  it("builds as-needed localized paths and EN/DE alternates without localhost leaks", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.invalid");

    expect(buildLocalizedPath("en", "/")).toBe("/");
    expect(buildLocalizedPath("de", "/")).toBe("/de");
    expect(buildLocalizedPath("de", "/work")).toBe("/de/work");

    const alt = buildAlternates("de", "/work/axiom-auth");
    expect(alt?.canonical).toBe("https://example.invalid/de/work/axiom-auth");
    expect(alt?.languages).toEqual({
      en: "https://example.invalid/work/axiom-auth",
      de: "https://example.invalid/de/work/axiom-auth",
      "x-default": "https://example.invalid/work/axiom-auth",
    });

    const og = buildPageOpenGraph("en", "/about", "About", "Summary", "website");
    expect(og?.url).toBe("https://example.invalid/about");
  });

  it("escapes < as \\u003c in serialized JSON-LD payloads", () => {
    const json = serializeJsonLd(
      buildTechArticleJsonLd({
        origin: "https://example.invalid",
        url: "https://example.invalid/notes/test",
        title: "Test </script><script>alert(1)</script>",
        summary: "Safe summary",
        publishedAt: "2026-12-27",
        locale: "en",
      }),
    );
    expect(json).not.toContain("<");
    expect(json).toContain("\\u003c/script>");
    expect(buildPersonWebsiteJsonLd("https://example.invalid")["@graph"]).toHaveLength(2);
    expect(
      buildCreativeWorkJsonLd({
        origin: "https://example.invalid",
        url: "https://example.invalid/work/axiom-auth",
        title: "Axiom Auth",
        summary: "Summary",
        year: "2026",
        repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
      })["@type"],
    ).toBe("SoftwareSourceCode");
  });
});
