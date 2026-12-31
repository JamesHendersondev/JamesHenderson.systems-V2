import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import {
  buildAlternates,
  buildCreativeWorkJsonLd,
  buildPersonWebsiteJsonLd,
  buildTechArticleJsonLd,
} from "@/lib/seo";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("sitemap & JSON-LD graph integrity", () => {
  it("emits lastModified and reciprocal x-default hreflang without localhost leaks", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.invalid");

    const entries = await sitemap();
    expect(entries.length).toBeGreaterThan(10);

    for (const entry of entries) {
      expect(entry.url).not.toContain("localhost");
      expect(entry.url).toMatch(/^https:\/\/example\.invalid/);
      expect(entry.lastModified).toBeDefined();

      const languages = entry.alternates?.languages as Record<string, string> | undefined;
      expect(languages?.en).toBeDefined();
      expect(languages?.de).toBeDefined();
      expect(languages?.["x-default"]).toBeDefined();
      expect(languages?.["x-default"]).toBe(languages?.en);
    }
  });

  it("links Person @id across CreativeWork, TechArticle, and WebSite schemas", () => {
    const origin = "https://example.invalid";
    const personWebsite = buildPersonWebsiteJsonLd(origin);
    const [person, website] = personWebsite["@graph"];

    expect(person).toBeDefined();
    expect(website).toBeDefined();
    if (person === undefined || website === undefined) {
      return;
    }

    expect(person["@id"]).toBe(`${origin}/#person`);
    expect(person.knowsLanguage).toEqual(["en", "de"]);
    expect(person.image).toContain("james.webp");
    expect(website.publisher["@id"]).toBe(`${origin}/#person`);

    const creativeWorkWithYear = buildCreativeWorkJsonLd({
      origin,
      url: `${origin}/work/axiom-auth`,
      title: "Axiom Auth",
      summary: "Edge identity platform",
      repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
      year: "2026",
    });
    expect(creativeWorkWithYear.author["@id"]).toBe(`${origin}/#person`);
    expect(creativeWorkWithYear.dateCreated).toBe("2026-01-01");

    const creativeWorkWithoutYear = buildCreativeWorkJsonLd({
      origin,
      url: `${origin}/work/axiom-auth`,
      title: "Axiom Auth",
      summary: "Edge identity platform",
      repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
    });
    expect("dateCreated" in creativeWorkWithoutYear).toBe(false);

    const article = buildTechArticleJsonLd({
      origin,
      url: `${origin}/notes/outbox-cache-race`,
      title: "Preventing outbox races",
      summary: "Transactional outbox",
      publishedAt: "2026-10-14",
      updatedAt: "2026-12-27T00:00:00.000Z",
      locale: "en",
    });
    expect(article.author["@id"]).toBe(`${origin}/#person`);
    expect(article.datePublished).toBe("2026-10-14");
    expect(article.dateModified).toBe("2026-12-27T00:00:00.000Z");

    const alternates = buildAlternates("de", "/work/axiom-auth");
    expect(alternates?.canonical).toBe(`${origin}/de/work/axiom-auth`);
    expect(alternates?.languages?.["x-default"]).toBe(`${origin}/work/axiom-auth`);
  });
});
