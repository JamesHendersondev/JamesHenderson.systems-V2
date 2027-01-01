import { desc } from "drizzle-orm";
import type { MetadataRoute } from "next";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl } from "@/config/site";
import { buildLocalizedPath } from "@/lib/seo";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const STATIC_PUBLIC_PATHS = [
  "/",
  "/work",
  "/process",
  "/notes",
  "/about",
  "/contact",
  "/privacy",
  "/imprint",
] as const;

const STATIC_LAST_MODIFIED = new Date("2026-12-31T00:00:00.000Z");

interface CachedNoteEntry {
  readonly slug: string;
  readonly updatedAt: Date;
}

let cachedNotes: readonly CachedNoteEntry[] = [];
let cachedNotesAt = 0;
const NOTES_CACHE_TTL_MS = 10 * 60 * 1000;

const getCachedNotes = async (): Promise<readonly CachedNoteEntry[]> => {
  const now = Date.now();
  if (cachedNotes.length > 0 && now - cachedNotesAt < NOTES_CACHE_TTL_MS) {
    return cachedNotes;
  }
  if (!process.env.DATABASE_URL?.trim()) {
    return [];
  }
  try {
    const db = createDbClient();
    const rows = await db
      .select({ slug: notes.slug, updatedAt: notes.updatedAt })
      .from(notes)
      .orderBy(desc(notes.publishedAt));
    cachedNotes = rows;
    cachedNotesAt = now;
    return rows;
  } catch (error) {
    logger.error({ err: error }, "Failed to query notes for sitemap.xml");
    return cachedNotes;
  }
};

const resolveOrigin = (): string => {
  const configured = getSiteUrl();
  return configured?.origin ?? "https://jameshendersondev.com";
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const origin = resolveOrigin();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PUBLIC_PATHS) {
    const enUrl = `${origin}${buildLocalizedPath("en", path)}`;
    const deUrl = `${origin}${buildLocalizedPath("de", path)}`;
    entries.push({
      url: enUrl,
      lastModified: STATIC_LAST_MODIFIED,
      alternates: {
        languages: {
          en: enUrl,
          de: deUrl,
          "x-default": enUrl,
        },
      },
    });
  }

  for (const project of featuredProjects) {
    const route = `/work/${project.slug}`;
    const enUrl = `${origin}${buildLocalizedPath("en", route)}`;
    const deUrl = `${origin}${buildLocalizedPath("de", route)}`;
    entries.push({
      url: enUrl,
      lastModified: STATIC_LAST_MODIFIED,
      alternates: {
        languages: {
          en: enUrl,
          de: deUrl,
          "x-default": enUrl,
        },
      },
    });
  }

  const noteRows = await getCachedNotes();
  for (const note of noteRows) {
    const route = `/notes/${note.slug}`;
    const enUrl = `${origin}${buildLocalizedPath("en", route)}`;
    const deUrl = `${origin}${buildLocalizedPath("de", route)}`;
    entries.push({
      url: enUrl,
      lastModified: note.updatedAt,
      alternates: {
        languages: {
          en: enUrl,
          de: deUrl,
          "x-default": enUrl,
        },
      },
    });
  }

  return entries;
};

export default sitemap;
