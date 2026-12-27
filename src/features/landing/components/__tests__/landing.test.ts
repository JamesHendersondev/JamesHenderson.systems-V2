import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { featuredProjects } from "@/config/projects";
import { validateInquiryDraft } from "@/features/landing/lib/inquiry-validation";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../../public");

describe("landing assets", () => {
  it("resolves james.webp and every featured project plate on disk", () => {
    expect(existsSync(path.join(PUBLIC_ROOT, "images/james.webp"))).toBe(true);

    for (const project of featuredProjects) {
      const relativePath = project.platePath.replace(/^\//, "");
      expect(
        existsSync(path.join(PUBLIC_ROOT, relativePath)),
        `Missing plate asset: ${project.platePath}`,
      ).toBe(true);
    }

    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/drafting-grain-tile.webp"))).toBe(
      false,
    );
  });
});

describe("validateInquiryDraft", () => {
  it("accepts valid bilingual Unicode drafts and rejects invalid fields", () => {
    const valid = validateInquiryDraft({
      name: "Jürgen Müller-Schmidt",
      email: "  TEST@Example.DE ",
      message: "Wir benötigen Unterstützung bei einer TypeScript-API.",
      locale: "de",
      website: "",
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.email).toBe("test@example.de");
    }

    const invalid = validateInquiryDraft({
      name: "A",
      email: "not-an-email",
      message: "short",
      locale: "en",
      website: "https://bot.example",
    });
    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      expect(invalid.errors.name).toBeDefined();
      expect(invalid.errors.email).toBeDefined();
      expect(invalid.errors.message).toBeDefined();
      expect(invalid.errors.website).toBeDefined();
    }
  });
});
