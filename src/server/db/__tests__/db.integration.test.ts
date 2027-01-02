import path from "node:path";
import { desc, eq } from "drizzle-orm";
import { migrate } from "drizzle-orm/neon-http/migrator";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { type AppDatabase, createDbClient } from "@/server/db/client";
import { contactInquiries } from "@/server/db/schema/contact";
import { contactReplies } from "@/server/db/schema/contact-reply";
import { notes } from "@/server/db/schema/note";

const INTEGRATION_URL = process.env.INTEGRATION_DATABASE_URL?.trim();
const HAS_REAL_URL =
  Boolean(INTEGRATION_URL) && !INTEGRATION_URL?.includes("<") && !INTEGRATION_URL?.includes(">");
const MIGRATIONS_DIR = path.resolve(import.meta.dirname, "../migrations");

describe.runIf(HAS_REAL_URL)("server/db real-PostgreSQL integration", () => {
  let db: AppDatabase;
  const createdInquiryIds: string[] = [];
  const createdNoteIds: string[] = [];

  beforeAll(async () => {
    db = createDbClient(INTEGRATION_URL);
    await migrate(db, { migrationsFolder: MIGRATIONS_DIR });
  });

  afterAll(async () => {
    for (const id of createdInquiryIds) {
      await db.delete(contactInquiries).where(eq(contactInquiries.id, id));
    }
    for (const id of createdNoteIds) {
      await db.delete(notes).where(eq(notes.id, id));
    }
  });

  it("enforces CHECK constraints, persists contact_replies, and cascades on inquiry delete", async () => {
    const validHash = "b".repeat(64);

    const inserted = await db
      .insert(contactInquiries)
      .values({
        name: "Integration Check",
        email: "integration@example.invalid",
        message: "Verifying real PostgreSQL schema, CHECK constraints, and indexes.",
        locale: "en",
        ipHash: validHash,
      })
      .returning();

    const row = inserted[0];
    expect(row?.id).toBeDefined();
    if (row === undefined) {
      return;
    }
    createdInquiryIds.push(row.id);

    await db
      .update(contactInquiries)
      .set({ readAt: new Date() })
      .where(eq(contactInquiries.id, row.id));

    const found = await db
      .select()
      .from(contactInquiries)
      .where(eq(contactInquiries.id, row.id))
      .orderBy(desc(contactInquiries.createdAt));

    expect(found[0]?.readAt).not.toBeNull();

    await expect(
      db.insert(contactInquiries).values({
        name: "Bad Locale",
        email: "bad@example.invalid",
        message: "Should reject unsupported locale.",
        locale: "fr",
        ipHash: validHash,
      }),
    ).rejects.toThrow();

    await expect(
      db.insert(contactReplies).values({
        inquiryId: row.id,
        direction: "invalid",
        subject: "Re: Check",
        body: "Should fail direction CHECK constraint.",
      }),
    ).rejects.toThrow();

    const insertedReplies = await db
      .insert(contactReplies)
      .values({
        inquiryId: row.id,
        direction: "outbound",
        subject: "Re: Integration Check",
        body: "Reply persisted for cascade verification.",
        resendMessageId: "re_integration_123",
      })
      .returning();

    expect(insertedReplies[0]?.inquiryId).toBe(row.id);

    await db.delete(contactInquiries).where(eq(contactInquiries.id, row.id));
    const remainingReplies = await db
      .select()
      .from(contactReplies)
      .where(eq(contactReplies.inquiryId, row.id));
    expect(remainingReplies).toHaveLength(0);

    const insertedNote = await db
      .insert(notes)
      .values({
        slug: `integration-note-${Date.now()}`,
        topic: "databases",
        titleEn: "Integration Note",
        titleDe: "Integrationsnotiz",
        summaryEn: "Short integration test summary",
        summaryDe: "Kurze Integrationszusammenfassung",
        p1En: "Paragraph one",
        p1De: "Absatz eins",
        p2En: "Paragraph two",
        p2De: "Absatz zwei",
        publishedAt: "2026-12-27",
      })
      .returning();

    if (insertedNote[0] !== undefined) {
      createdNoteIds.push(insertedNote[0].id);
    }
  });
});
