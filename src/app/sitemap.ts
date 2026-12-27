import { desc } from "drizzle-orm";
import type { MetadataRoute } from "next";
import { connection } from "next/server";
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

const resolveOriginForSitemap = (): string => {
  const configured = getSiteUrl();
  if (configured !== null) {
    return configured.origin;
  }
  return "http://localhost:3000";
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  await connection();
  const origin = resolveOriginForSitemap();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PUBLIC_PATHS) {
    entries.push({
      url: `${origin}${buildLocalizedPath("en", path)}`,
      changeFrequency: path === "/" || path === "/notes" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: {
          en: `${origin}${buildLocalizedPath("en", path)}`,
          de: `${origin}${buildLocalizedPath("de", path)}`,
        },
      },
    });
  }

  for (const project of featuredProjects) {
    const route = `/work/${project.slug}`;
    entries.push({
      url: `${origin}${buildLocalizedPath("en", route)}`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${origin}${buildLocalizedPath("en", route)}`,
          de: `${origin}${buildLocalizedPath("de", route)}`,
        },
      },
    });
  }

  if (process.env.DATABASE_URL?.trim()) {
    try {
      const db = createDbClient();
      const noteRows = await db
        .select({
          slug: notes.slug,
          publishedAt: notes.publishedAt,
          updatedAt: notes.updatedAt,
        })
        .from(notes)
        .orderBy(desc(notes.publishedAt));

      for (const note of noteRows) {
        const route = `/notes/${note.slug}`;
        entries.push({
          url: `${origin}${buildLocalizedPath("en", route)}`,
          lastModified: note.updatedAt,
          changeFrequency: "monthly",
          priority: 0.7,
          alternates: {
            languages: {
              en: `${origin}${buildLocalizedPath("en", route)}`,
              de: `${origin}${buildLocalizedPath("de", route)}`,
            },
          },
        });
      }
    } catch (error) {
      logger.error({ err: error }, "Failed to query notes for sitemap.xml");
    }
  }

  return entries;
};

export default sitemap;
