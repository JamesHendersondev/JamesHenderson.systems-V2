import { getTableColumns, getTableName } from "drizzle-orm";
import { afterEach, describe, expect, it } from "vitest";
import { type AppDatabase, createDbClient } from "@/server/db/client";
import {
  type ContactInquiryRow,
  contactInquiries,
  type NewContactInquiryRow,
} from "@/server/db/schema/contact";
import {
  type ContactReplyRow,
  contactReplies,
  type NewContactReplyRow,
} from "@/server/db/schema/contact-reply";
import { type NewNoteRow, type NoteRow, notes } from "@/server/db/schema/note";
import { resetServerEnvCache } from "@/server/env";
import { AppError } from "@/server/errors";

afterEach(() => {
  resetServerEnvCache();
});

describe("server/db/schema/contact", () => {
  it("defines contact_inquiries with expected columns and row types", () => {
    expect(getTableName(contactInquiries)).toBe("contact_inquiries");
    const columnNames = Object.keys(getTableColumns(contactInquiries));
    expect(columnNames).toEqual([
      "id",
      "name",
      "email",
      "message",
      "locale",
      "ipHash",
      "readAt",
      "createdAt",
      "expiresAt",
    ]);

    const sampleInsert: NewContactInquiryRow = {
      name: "Hannah Brooks",
      email: "hannah@example.com",
      message: "Checking schema insert type contract.",
      locale: "en",
      ipHash: "a".repeat(64),
    };
    const sampleSelect: ContactInquiryRow = {
      ...sampleInsert,
      id: "550e8400-e29b-41d4-a716-446655440000",
      locale: "en",
      readAt: null,
      createdAt: new Date("2026-12-20T10:00:00.000Z"),
      expiresAt: new Date("2027-03-20T10:00:00.000Z"),
    };
    expect(sampleSelect.ipHash).toHaveLength(64);
  });

  it("defines contact_replies with expected columns and row types", () => {
    expect(getTableName(contactReplies)).toBe("contact_replies");
    expect(Object.keys(getTableColumns(contactReplies))).toEqual([
      "id",
      "inquiryId",
      "direction",
      "subject",
      "body",
      "resendMessageId",
      "sentAt",
    ]);

    const sampleInsert: NewContactReplyRow = {
      inquiryId: "550e8400-e29b-41d4-a716-446655440000",
      direction: "outbound",
      subject: "Re: Your inquiry",
      body: "Thanks for reaching out.",
      resendMessageId: "re_test_123",
    };
    const sampleSelect: ContactReplyRow = {
      ...sampleInsert,
      id: "660e8400-e29b-41d4-a716-446655440000",
      direction: "outbound",
      resendMessageId: "re_test_123",
      sentAt: new Date("2027-01-02T10:00:00.000Z"),
    };
    expect(sampleSelect.direction).toBe("outbound");
  });

  it("defines notes table with expected bilingual columns", () => {
    expect(getTableName(notes)).toBe("notes");
    const cols = Object.keys(getTableColumns(notes));
    expect(cols).toContain("slug");
    expect(cols).toContain("titleEn");
    expect(cols).toContain("titleDe");

    const sampleInsert: NewNoteRow = {
      slug: "sample-note",
      topic: "security",
      titleEn: "Sample Note",
      titleDe: "Beispielnotiz",
      summaryEn: "Short summary",
      summaryDe: "Kurze Zusammenfassung",
      p1En: "Paragraph one",
      p1De: "Absatz eins",
      p2En: "Paragraph two",
      p2De: "Absatz zwei",
      publishedAt: "2026-12-27",
    };
    const sampleSelect: NoteRow = {
      ...sampleInsert,
      id: "550e8400-e29b-41d4-a716-446655440000",
      sidenoteEn: null,
      sidenoteDe: null,
      codeSnippet: null,
      codeFilename: null,
      codeLang: "typescript",
      readTimeMinutes: 5,
      relatedCaseStudySlug: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    expect(sampleSelect.slug).toBe("sample-note");
  });
});

describe("server/db/client", () => {
  it("fails closed with AppError 500 when DATABASE_URL is missing or empty", () => {
    expect(() => createDbClient()).toThrow(AppError);
    expect(() => createDbClient("   ")).toThrow(AppError);
  });

  it("fails closed without echoing secret values on invalid DATABASE_URL", () => {
    const canary = "canary-never-echo-db-password";
    let caught: unknown;
    try {
      createDbClient(`mysql://admin:${canary}@example.invalid/db`);
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(AppError);
    if (caught instanceof AppError) {
      expect(caught.status).toBe(500);
      expect(caught.code).toBe("DB_CONFIG_ERROR");
      expect(caught.message).not.toContain(canary);
      expect(caught.publicDetail).not.toContain(canary);
    }

    expect(() => createDbClient("postgresql://")).toThrow(AppError);
  });

  it("returns a typed Drizzle Neon HTTP client for valid postgres URLs", () => {
    const db: AppDatabase = createDbClient("postgresql://example.invalid/portfolio");
    expect(db.query.contactInquiries).toBeDefined();
    expect(db.query.contactReplies).toBeDefined();
    expect(db.query.notes).toBeDefined();
  });
});
