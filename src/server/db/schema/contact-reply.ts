import { sql } from "drizzle-orm";
import { check, index, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { contactInquiries } from "@/server/db/schema/contact";

export const contactReplies = pgTable(
  "contact_replies",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    inquiryId: uuid("inquiry_id")
      .notNull()
      .references(() => contactInquiries.id, { onDelete: "cascade" }),
    direction: varchar("direction", { length: 16 }).default("outbound").notNull(),
    subject: varchar("subject", { length: 200 }).notNull(),
    body: text("body").notNull(),
    resendMessageId: varchar("resend_message_id", { length: 120 }),
    sentAt: timestamp("sent_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("contact_replies_inquiry_id_sent_at_idx").on(table.inquiryId, table.sentAt),
    check("contact_replies_direction_check", sql`${table.direction} in ('outbound', 'inbound')`),
    check("contact_replies_body_len_check", sql`char_length(${table.body}) <= 10000`),
  ],
);

export type ContactReplyRow = typeof contactReplies.$inferSelect;
export type NewContactReplyRow = typeof contactReplies.$inferInsert;
