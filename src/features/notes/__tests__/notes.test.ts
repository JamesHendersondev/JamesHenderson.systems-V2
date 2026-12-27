import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getNoteBySlug, LAB_NOTES } from "@/features/notes/data/notes";
import { filterNotes, parseNoteTopic, parseSearchQuery } from "@/features/notes/lib/notes-filter";
import { NoteMetadataSchema } from "@/server/contracts";
import enNotes from "../../../../messages/en/notes.json";

const PUBLIC_ROOT = path.resolve(import.meta.dirname, "../../../../public");

describe("notes assets & metadata", () => {
  it("verifies plate assets exist and all 5 notes pass NoteMetadataSchema", () => {
    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/notes-archival-binder.webp"))).toBe(
      true,
    );
    expect(existsSync(path.join(PUBLIC_ROOT, "images/plates/empty-state-blueprint.webp"))).toBe(
      true,
    );
    expect(LAB_NOTES).toHaveLength(5);

    for (const note of LAB_NOTES) {
      const copy = enNotes.entries[note.i18nKey];
      const parsed = NoteMetadataSchema.safeParse({
        id: note.id,
        slug: note.slug,
        title: copy.title,
        summary: copy.summary,
        topic: note.topic,
        publishedAt: note.publishedAt,
        readTimeMinutes: note.readTimeMinutes,
        locale: "en",
        relatedCaseStudySlug: note.relatedCaseStudySlug,
      });
      expect(parsed.success, `Invalid metadata for ${note.slug}`).toBe(true);
    }

    expect(getNoteBySlug("outbox-cache-race")?.id).toBe("01");
    expect(getNoteBySlug("missing-note")).toBeNull();
  });
});

describe("notes filter helpers", () => {
  it("parses query params safely and filters by topic and search text", () => {
    expect(parseNoteTopic("CRYPTOGRAPHY")).toBe("cryptography");
    expect(parseNoteTopic("invalid")).toBe("all");
    expect(parseSearchQuery("  paseto  ")).toBe("paseto");
    expect(parseSearchQuery("a".repeat(200))).toHaveLength(120);

    const searchable = LAB_NOTES.map((note) => ({
      id: note.id,
      slug: note.slug,
      topic: note.topic,
      title: enNotes.entries[note.i18nKey].title,
      summary: enNotes.entries[note.i18nKey].summary,
    }));

    expect(filterNotes(searchable, "all", "")).toHaveLength(5);
    expect(filterNotes(searchable, "cryptography", "")).toHaveLength(2);
    expect(filterNotes(searchable, "all", "stream").map((n) => n.slug)).toEqual([
      "v8-isolate-streaming",
    ]);
    expect(filterNotes(searchable, "databases", "outbox")).toHaveLength(0);
  });
});
