import { z } from "zod";
import { ContactLocaleSchema } from "@/server/contracts/contact";

export const NOTE_TOPICS = [
  "distributed-systems",
  "cryptography",
  "edge-runtime",
  "security",
  "databases",
] as const;

export const CASE_STUDY_SLUGS = [
  "axiom-auth",
  "sonderix-core",
  "ai-commit",
  "james-systems",
  "james-systems-v2",
] as const;

export const NoteTopicSchema = z.enum(NOTE_TOPICS);
export const CaseStudySlugSchema = z.enum(CASE_STUDY_SLUGS);

export const NoteMetadataSchema = z.object({
  id: z.string().regex(/^\d{2}$/, "Note ID must be a two-digit sequence like 01."),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case."),
  title: z.string().trim().min(2).max(160),
  summary: z.string().trim().min(3).max(320),
  topic: NoteTopicSchema,
  publishedAt: z.iso.date(),
  readTimeMinutes: z.number().int().min(1).max(120),
  locale: ContactLocaleSchema,
  relatedCaseStudySlug: CaseStudySlugSchema.optional(),
});

export const AdminNoteSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must use lowercase letters, numbers, and hyphens."),
  topic: NoteTopicSchema,
  titleEn: z.string().trim().min(2, "Title (EN) must be at least 2 characters.").max(160),
  titleDe: z.string().trim().min(2, "Title (DE) must be at least 2 characters.").max(160),
  summaryEn: z.string().trim().min(3, "Summary (EN) must be at least 3 characters.").max(320),
  summaryDe: z.string().trim().min(3, "Summary (DE) must be at least 3 characters.").max(320),
  p1En: z.string().trim().min(3, "Paragraph 1 (EN) must be at least 3 characters."),
  p1De: z.string().trim().min(3, "Paragraph 1 (DE) must be at least 3 characters."),
  p2En: z.string().trim().min(3, "Paragraph 2 (EN) must be at least 3 characters."),
  p2De: z.string().trim().min(3, "Paragraph 2 (DE) must be at least 3 characters."),
  sidenoteEn: z.string().trim().optional(),
  sidenoteDe: z.string().trim().optional(),
  codeSnippet: z.string().optional(),
  codeFilename: z.string().trim().optional(),
  codeLang: z.enum(["typescript", "tsx", "bash", "json", "sql", "yaml"]).default("typescript"),
  readTimeMinutes: z.number().int().min(1).max(120).default(5),
  relatedCaseStudySlug: z
    .union([CaseStudySlugSchema, z.literal("")])
    .transform((value) => (value === "" ? undefined : value))
    .optional(),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD."),
});

export const AdminNoteDtoSchema = AdminNoteSchema.extend({
  id: z.uuid(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export type NoteTopic = z.infer<typeof NoteTopicSchema>;
export type CaseStudySlug = z.infer<typeof CaseStudySlugSchema>;
export type NoteMetadata = z.infer<typeof NoteMetadataSchema>;
export type AdminNoteInput = z.infer<typeof AdminNoteSchema>;
export type AdminNoteDto = z.infer<typeof AdminNoteDtoSchema>;
