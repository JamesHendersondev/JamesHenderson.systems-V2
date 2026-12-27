import { sql } from "drizzle-orm";
import { check, index, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const contactInquiries = pgTable(
  "contact_inquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    message: text("message").notNull(),
    locale: varchar("locale", { length: 2 }).default("en").notNull(),
    ipHash: varchar("ip_hash", { length: 64 }).notNull(),
    readAt: timestamp("read_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true })
      .default(sql`now() + interval '90 days'`)
      .notNull(),
  },
  (table) => [
    index("contact_inquiries_created_at_desc_idx").on(table.createdAt.desc()),
    index("contact_inquiries_expires_at_idx").on(table.expiresAt),
    check("contact_inquiries_locale_check", sql`${table.locale} in ('en', 'de')`),
    check("contact_inquiries_ip_hash_hex_check", sql`${table.ipHash} ~ '^[0-9a-f]{64}$'`),
    check("contact_inquiries_message_len_check", sql`char_length(${table.message}) <= 5000`),
  ],
);

export type ContactInquiryRow = typeof contactInquiries.$inferSelect;
export type NewContactInquiryRow = typeof contactInquiries.$inferInsert;
