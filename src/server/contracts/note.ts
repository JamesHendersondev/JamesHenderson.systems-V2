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
] as const;

export const NoteTopicSchema = z.enum(NOTE_TOPICS);
export const CaseStudySlugSchema = z.enum(CASE_STUDY_SLUGS);

export const NoteMetadataSchema = z.object({
  id: z.string().regex(/^\d{2}$/, "Note ID must be a two-digit sequence like 01."),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case."),
  title: z.string().trim().min(3).max(160),
  summary: z.string().trim().min(10).max(320),
  topic: NoteTopicSchema,
  publishedAt: z.iso.date(),
  readTimeMinutes: z.number().int().min(1).max(120),
  locale: ContactLocaleSchema,
  relatedCaseStudySlug: CaseStudySlugSchema.optional(),
});

export type NoteTopic = z.infer<typeof NoteTopicSchema>;
export type CaseStudySlug = z.infer<typeof CaseStudySlugSchema>;
export type NoteMetadata = z.infer<typeof NoteMetadataSchema>;
