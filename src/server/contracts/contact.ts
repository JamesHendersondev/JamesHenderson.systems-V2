import { z } from "zod";

if (typeof window !== "undefined") {
  z.config({ jitless: true });
}

export const SUPPORTED_LOCALES = ["en", "de"] as const;
export const ContactLocaleSchema = z.enum(SUPPORTED_LOCALES);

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

export const ContactLeadDtoSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(120),
  email: z.email(),
  message: z.string().min(1).max(5000),
  locale: ContactLocaleSchema,
  readAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  expiresAt: z.iso.datetime(),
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
export type ContactRequestInput = z.input<typeof ContactRequestSchema>;
export type ContactRequest = z.infer<typeof ContactRequestSchema>;
export type ContactSubmissionResponse = z.infer<typeof ContactSubmissionResponseSchema>;
export type ContactLeadDto = z.infer<typeof ContactLeadDtoSchema>;
export type AdminLeadsResponse = z.infer<typeof AdminLeadsResponseSchema>;
export type PatchLeadRequest = z.infer<typeof PatchLeadRequestSchema>;

export const toContactLeadDto = (row: {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: string;
  readonly readAt?: Date | null;
  readonly createdAt: Date;
  readonly expiresAt: Date;
}): ContactLeadDto =>
  ContactLeadDtoSchema.parse({
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    locale: row.locale,
    readAt: row.readAt ? row.readAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    expiresAt: row.expiresAt.toISOString(),
  });
