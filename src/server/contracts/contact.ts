import { z } from "zod";

if (typeof window !== "undefined") {
  z.config({ jitless: true });
}

export const SUPPORTED_LOCALES = ["en", "de"] as const;
export const ContactLocaleSchema = z.enum(SUPPORTED_LOCALES);

export const CONTACT_REPLY_DIRECTIONS = ["outbound", "inbound"] as const;
export const ContactReplyDirectionSchema = z.enum(CONTACT_REPLY_DIRECTIONS);

const hasControlChars = (value: string, allowWhitespaceControls: boolean): boolean => {
  for (const char of value) {
    const code = char.codePointAt(0);
    if (code === undefined) {
      continue;
    }
    const isAllowed = allowWhitespaceControls && (code === 9 || code === 10 || code === 13);
    if (!isAllowed && (code < 32 || code === 127)) {
      return true;
    }
  }
  return false;
};

export const ContactRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer.")
    .refine((value) => !hasControlChars(value, false), "Name contains invalid characters."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email address is too long.")
    .pipe(z.email("Enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer.")
    .refine((value) => !hasControlChars(value, true), "Message contains invalid characters."),
  locale: ContactLocaleSchema.default("en"),
  website: z.string().trim().max(0, "Spam check failed.").default(""),
  altcha: z
    .string()
    .trim()
    .min(1, "Please complete the verification check.")
    .max(8192, "Verification payload is too large."),
});

export const ContactSubmissionResponseSchema = z.object({
  id: z.uuid(),
  receivedAt: z.iso.datetime(),
  message: z.string().min(1),
});

export const ContactReplyDtoSchema = z.object({
  id: z.uuid(),
  inquiryId: z.uuid(),
  direction: ContactReplyDirectionSchema,
  subject: z.string().min(1).max(200),
  body: z.string().min(1).max(10_000),
  resendMessageId: z.string().max(120).nullable(),
  sentAt: z.iso.datetime(),
});

export const CreateLeadReplyRequestSchema = z.object({
  inquiryId: z.uuid("Valid inquiry ID is required."),
  subject: z
    .string()
    .trim()
    .min(2, "Subject must be at least 2 characters.")
    .max(200, "Subject must be 200 characters or fewer.")
    .refine((value) => !hasControlChars(value, false), "Subject contains invalid characters."),
  body: z
    .string()
    .trim()
    .min(5, "Reply message must be at least 5 characters.")
    .max(10_000, "Reply message must be 10,000 characters or fewer.")
    .refine((value) => !hasControlChars(value, true), "Reply contains invalid characters."),
  clientRequestId: z.uuid().optional(),
});

export const CreateLeadReplyResponseSchema = z.object({
  created: z.boolean(),
  reply: ContactReplyDtoSchema,
});

export const ContactLeadDtoSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(120),
  email: z.email(),
  message: z.string().min(1).max(5000),
  locale: ContactLocaleSchema,
  readAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  expiresAt: z.iso.datetime(),
  replyCount: z.number().int().nonnegative().default(0),
  replies: z.array(ContactReplyDtoSchema).default([]),
});

export const PatchLeadRequestSchema = z.object({
  read: z.boolean(),
});

export const AdminLeadsResponseSchema = z.object({
  leads: z.array(ContactLeadDtoSchema),
  total: z.number().int().nonnegative(),
  queryLatencyMs: z.number().finite().nonnegative(),
});

export type ContactLocale = z.infer<typeof ContactLocaleSchema>;
export type ContactReplyDirection = z.infer<typeof ContactReplyDirectionSchema>;
export type ContactRequestInput = z.input<typeof ContactRequestSchema>;
export type ContactRequest = z.infer<typeof ContactRequestSchema>;
export type ContactSubmissionResponse = z.infer<typeof ContactSubmissionResponseSchema>;
export type ContactReplyDto = z.infer<typeof ContactReplyDtoSchema>;
export type CreateLeadReplyRequest = z.infer<typeof CreateLeadReplyRequestSchema>;
export type CreateLeadReplyResponse = z.infer<typeof CreateLeadReplyResponseSchema>;
export type ContactLeadDto = z.infer<typeof ContactLeadDtoSchema>;
export type AdminLeadsResponse = z.infer<typeof AdminLeadsResponseSchema>;
export type PatchLeadRequest = z.infer<typeof PatchLeadRequestSchema>;

export const toContactReplyDto = (row: {
  readonly id: string;
  readonly inquiryId: string;
  readonly direction: string;
  readonly subject: string;
  readonly body: string;
  readonly resendMessageId: string | null;
  readonly sentAt: Date;
}): ContactReplyDto =>
  ContactReplyDtoSchema.parse({
    id: row.id,
    inquiryId: row.inquiryId,
    direction: row.direction,
    subject: row.subject,
    body: row.body,
    resendMessageId: row.resendMessageId,
    sentAt: row.sentAt.toISOString(),
  });

export const toContactLeadDto = (
  row: {
    readonly id: string;
    readonly name: string;
    readonly email: string;
    readonly message: string;
    readonly locale: string;
    readonly readAt?: Date | null;
    readonly createdAt: Date;
    readonly expiresAt: Date;
  },
  replies: readonly ContactReplyDto[] = [],
): ContactLeadDto =>
  ContactLeadDtoSchema.parse({
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    locale: row.locale,
    readAt: row.readAt ? row.readAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    expiresAt: row.expiresAt.toISOString(),
    replyCount: replies.length,
    replies,
  });
