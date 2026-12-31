import { desc } from "drizzle-orm";
import { getSiteUrl, siteConfig } from "@/config/site";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";

export const dynamic = "force-dynamic";

const escapeXml = (unsafe: string): string =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET = async (): Promise<Response> => {
  const siteUrl = getSiteUrl();
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";

  let noteRows: readonly {
    readonly slug: string;
    readonly titleEn: string;
    readonly summaryEn: string;
    readonly publishedAt: string;
    readonly createdAt: Date;
  }[] = [];

  try {
    const db = createDbClient();
    noteRows = await db
      .select({
        slug: notes.slug,
        titleEn: notes.titleEn,
        summaryEn: notes.summaryEn,
        publishedAt: notes.publishedAt,
        createdAt: notes.createdAt,
      })
      .from(notes)
      .orderBy(desc(notes.publishedAt))
      .limit(20);
  } catch {
    noteRows = [];
  }

  const itemsXml = noteRows
    .map((note) => {
      const url = `${origin}/notes/${note.slug}`;
      const pubDate = new Date(note.publishedAt).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(note.titleEn)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${escapeXml(note.summaryEn)}</description>`,
        `      <pubDate>${pubDate}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(siteConfig.title)} — Engineering Notes</title>`,
    `    <link>${origin}/notes</link>`,
    `    <description>${escapeXml(siteConfig.description)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml"/>`,
    itemsXml,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(rssXml, {
    status: 200,
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
};
