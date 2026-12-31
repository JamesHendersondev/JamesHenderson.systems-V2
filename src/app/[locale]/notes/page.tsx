import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NotesHeader } from "@/features/notes/components/notes-header";
import { NotesTable } from "@/features/notes/components/notes-table";
import { filterNotes, parseNoteTopic, parseSearchQuery } from "@/features/notes/lib/notes-filter";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";
import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { type NoteRow, notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const TOPIC_SET = new Set<string>(NOTE_TOPICS);

const toNoteTopic = (raw: string): NoteTopic =>
  TOPIC_SET.has(raw) ? (raw as NoteTopic) : "distributed-systems";

interface NotesPageProps {
  readonly params: Promise<{ readonly locale: string }>;
  readonly searchParams: Promise<{
    readonly topic?: string | readonly string[];
    readonly q?: string | readonly string[];
  }>;
}

export const generateMetadata = async ({ params }: NotesPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "notes" });
  const title = t("index.metaTitle");
  const description = t("index.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/notes"),
    openGraph: buildPageOpenGraph(locale, "/notes", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const NotesPage = async ({ params, searchParams }: NotesPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const query = await searchParams;
  const activeTopic = parseNoteTopic(query.topic);
  const searchQuery = parseSearchQuery(query.q);
  const t = await getTranslations({ locale, namespace: "notes" });

  let dbRows: readonly NoteRow[] = [];
  let dbUnavailable = false;

  try {
    const db = createDbClient();
    dbRows = await db.select().from(notes).orderBy(desc(notes.publishedAt));
  } catch (error) {
    dbUnavailable = true;
    logger.error({ err: error }, "Failed to load notes archive from PostgreSQL");
  }

  const allRows = dbRows.map((row, idx) => {
    const topic = toNoteTopic(row.topic);
    return {
      id: String(dbRows.length - idx).padStart(2, "0"),
      slug: row.slug,
      topic,
      publishedAt: row.publishedAt,
      title: locale === "de" ? row.titleDe : row.titleEn,
      summary: locale === "de" ? row.summaryDe : row.summaryEn,
      topicLabel: t(`index.topics.${topic}`),
      readTimeLabel: `${row.readTimeMinutes} ${t("index.minRead")}`,
    };
  });

  const filteredRows = filterNotes(allRows, activeTopic, searchQuery);
  const hasFilters = activeTopic !== "all" || searchQuery !== "";

  return (
    <>
      <NotesHeader
        indexNum={t("index.indexNum")}
        eyebrow={t("index.eyebrow")}
        title={t("index.title")}
        subtitle={t("index.subtitle")}
        plateAlt={t("index.plateAlt")}
        activeTopic={activeTopic}
        initialQuery={searchQuery}
        filterLabels={{
          searchLabel: t("index.searchLabel"),
          searchPlaceholder: t("index.searchPlaceholder"),
          filterLabel: t("index.filterLabel"),
          topics: {
            all: t("index.topics.all"),
            "distributed-systems": t("index.topics.distributed-systems"),
            cryptography: t("index.topics.cryptography"),
            "edge-runtime": t("index.topics.edge-runtime"),
            security: t("index.topics.security"),
            databases: t("index.topics.databases"),
          },
        }}
      />
      <NotesTable
        rows={filteredRows}
        {...(dbUnavailable ? { dbErrorMessage: t("index.dbError") } : {})}
        cols={{
          date: t("index.cols.date"),
          id: t("index.cols.id"),
          title: t("index.cols.title"),
          topic: t("index.cols.topic"),
          readTime: t("index.cols.readTime"),
        }}
        empty={{
          alt: t("index.emptyAlt"),
          title: hasFilters ? t("index.emptyTitle") : t("index.emptyDbTitle"),
          body: hasFilters ? t("index.emptyBody") : t("index.emptyDbBody"),
          resetLabel: t("index.resetFilter"),
        }}
      />
    </>
  );
};

export default NotesPage;
