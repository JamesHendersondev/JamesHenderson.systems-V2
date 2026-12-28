import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  filterNotes,
  parseNoteTopic,
  parseSearchQuery,
  type SearchableNote,
} from "@/features/notes/lib/notes-filter";
import { AdminNoteSchema } from "@/server/contracts";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../public");

describe("notes assets & AdminNoteSchema", () => {
  it("verifies plate assets exist and validates note payloads", () => {
    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/notes-archival-binder.webp"))).toBe(
      true,
    );
    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/empty-state-blueprint.webp"))).toBe(
      true,
    );

    const valid = AdminNoteSchema.safeParse({
      slug: "outbox-cache-race",
      topic: "distributed-systems",
      titleEn: "Outbox race",
      titleDe: "Outbox-Rennen",
      summaryEn: "Short summary",
      summaryDe: "Kurze Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-12-27",
      relatedCaseStudySlug: "",
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.relatedCaseStudySlug).toBeUndefined();
    }

    const badSlug = AdminNoteSchema.safeParse({
      slug: "Bad Slug!",
      topic: "security",
      titleEn: "Title",
      titleDe: "Titel",
      summaryEn: "Summary",
      summaryDe: "Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-12-27",
    });
    expect(badSlug.success).toBe(false);

    const badDate = AdminNoteSchema.safeParse({
      slug: "valid-slug",
      topic: "security",
      titleEn: "Title",
      titleDe: "Titel",
      summaryEn: "Summary",
      summaryDe: "Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-99-99",
    });
    expect(badDate.success).toBe(false);
  });
});

describe("notes filter helpers", () => {
  it("parses query params safely and filters by topic and search text", () => {
    expect(parseNoteTopic("CRYPTOGRAPHY")).toBe("cryptography");
    expect(parseNoteTopic("invalid")).toBe("all");
    expect(parseSearchQuery("  paseto  ")).toBe("paseto");
    expect(parseSearchQuery("a".repeat(200))).toHaveLength(120);

    const searchable: readonly SearchableNote[] = [
      {
        id: "01",
        slug: "outbox-cache-race",
        topic: "distributed-systems",
        title: "Outbox cache race",
        summary: "Transactional outbox details",
      },
      {
        id: "02",
        slug: "v8-isolate-streaming",
        topic: "edge-runtime",
        title: "V8 streaming",
        summary: "Keyset pagination stream",
      },
    ];

    expect(filterNotes(searchable, "all", "")).toHaveLength(2);
    expect(filterNotes(searchable, "edge-runtime", "")).toHaveLength(1);
    expect(filterNotes(searchable, "all", "stream").map((n) => n.slug)).toEqual([
      "v8-isolate-streaming",
    ]);
    expect(filterNotes(searchable, "databases", "outbox")).toHaveLength(0);
  });
});
