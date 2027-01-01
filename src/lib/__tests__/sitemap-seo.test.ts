import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import {
  buildAlternates,
  buildCreativeWorkJsonLd,
  buildPersonWebsiteJsonLd,
  buildTechArticleJsonLd,
} from "@/lib/seo";

const TEST_ORIGIN = "https://example.invalid";

beforeEach(() => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", TEST_ORIGIN);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("sitemap & JSON-LD graph integrity", () => {
  it("emits lastModified and reciprocal x-default hreflang without localhost leaks", async () => {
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
    const personWebsite = buildPersonWebsiteJsonLd(TEST_ORIGIN);
    const [person, website] = personWebsite["@graph"];

    expect(person).toBeDefined();
    expect(website).toBeDefined();
    if (person === undefined || website === undefined) {
      return;
    }

    expect(person["@id"]).toBe(`${TEST_ORIGIN}/#person`);
    expect(person.knowsLanguage).toEqual(["en", "de"]);
    expect(person.image).toContain("james.webp");
    expect(website.publisher["@id"]).toBe(`${TEST_ORIGIN}/#person`);

    const creativeWorkWithYear = buildCreativeWorkJsonLd({
      origin: TEST_ORIGIN,
      url: `${TEST_ORIGIN}/work/axiom-auth`,
      title: "Axiom Auth",
      summary: "Edge identity platform",
      repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
      year: "2026",
    });
    expect(creativeWorkWithYear.author["@id"]).toBe(`${TEST_ORIGIN}/#person`);
    expect(creativeWorkWithYear.dateCreated).toBe("2026-01-01");

    const creativeWorkWithoutYear = buildCreativeWorkJsonLd({
      origin: TEST_ORIGIN,
      url: `${TEST_ORIGIN}/work/axiom-auth`,
      title: "Axiom Auth",
      summary: "Edge identity platform",
      repoUrl: "https://github.com/JamesHendersondev/axiom-auth",
    });
    expect("dateCreated" in creativeWorkWithoutYear).toBe(false);

    const article = buildTechArticleJsonLd({
      origin: TEST_ORIGIN,
      url: `${TEST_ORIGIN}/notes/outbox-cache-race`,
      title: "Preventing outbox races",
      summary: "Transactional outbox",
      publishedAt: "2026-10-14",
      updatedAt: "2026-12-27T00:00:00.000Z",
      locale: "en",
    });
    expect(article.author["@id"]).toBe(`${TEST_ORIGIN}/#person`);
    expect(article.datePublished).toBe("2026-10-14");
    expect(article.dateModified).toBe("2026-12-27T00:00:00.000Z");

    const alternates = buildAlternates("de", "/work/axiom-auth");
    expect(alternates?.canonical).toBe(`${TEST_ORIGIN}/de/work/axiom-auth`);
    expect(alternates?.languages?.["x-default"]).toBe(`${TEST_ORIGIN}/work/axiom-auth`);
  });
});
