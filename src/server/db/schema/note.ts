import { integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const notes = pgTable("notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  topic: varchar("topic", { length: 40 }).notNull(),
  titleEn: varchar("title_en", { length: 160 }).notNull(),
  titleDe: varchar("title_de", { length: 160 }).notNull(),
  summaryEn: varchar("summary_en", { length: 320 }).notNull(),
  summaryDe: varchar("summary_de", { length: 320 }).notNull(),
  p1En: text("p1_en").notNull(),
  p1De: text("p1_de").notNull(),
  p2En: text("p2_en").notNull(),
  p2De: text("p2_de").notNull(),
  sidenoteEn: text("sidenote_en"),
  sidenoteDe: text("sidenote_de"),
  codeSnippet: text("code_snippet"),
  codeFilename: varchar("code_filename", { length: 80 }),
  codeLang: varchar("code_lang", { length: 20 }).default("typescript"),
  readTimeMinutes: integer("read_time_minutes").default(5).notNull(),
  relatedCaseStudySlug: varchar("related_case_study_slug", { length: 60 }),
  publishedAt: varchar("published_at", { length: 10 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type NoteRow = typeof notes.$inferSelect;
export type NewNoteRow = typeof notes.$inferInsert;
