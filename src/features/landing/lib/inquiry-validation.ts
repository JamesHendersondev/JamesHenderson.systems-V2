import type { AppLocale } from "@/i18n/routing";
import { ContactRequestSchema } from "@/server/contracts";

const ContactDraftSchema = ContactRequestSchema.pick({
  name: true,
  email: true,
  message: true,
  locale: true,
  website: true,
});

export type InquiryFieldKey = "name" | "email" | "message" | "website" | "altcha";
export type InquiryFieldErrors = Partial<Record<InquiryFieldKey, string>>;

export const validateInquiryDraft = (draft: {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: AppLocale;
  readonly website: string;
}) => {
  const result = ContactDraftSchema.safeParse(draft);
  if (result.success) {
    return { success: true as const, data: result.data };
  }

  const errors: InquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (
      (key === "name" || key === "email" || key === "message" || key === "website") &&
      errors[key] === undefined
    ) {
      errors[key] = issue.message;
    }
  }
  return { success: false as const, errors };
};
