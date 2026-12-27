import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NotesHeader } from "@/features/notes/components/notes-header";
import { NotesTable } from "@/features/notes/components/notes-table";
import { LAB_NOTES } from "@/features/notes/data/notes";
import { filterNotes, parseNoteTopic, parseSearchQuery } from "@/features/notes/lib/notes-filter";
import { routing } from "@/i18n/routing";

export const instant = false;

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
  return {
    title: t("index.metaTitle"),
    description: t("index.metaDescription"),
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

  const allRows = LAB_NOTES.map((note) => ({
    id: note.id,
    slug: note.slug,
    topic: note.topic,
    publishedAt: note.publishedAt,
    title: t(`entries.${note.i18nKey}.title`),
    summary: t(`entries.${note.i18nKey}.summary`),
    topicLabel: t(`index.topics.${note.topic}`),
    readTimeLabel: `${note.readTimeMinutes} ${t("index.minRead")}`,
  }));

  const filteredRows = filterNotes(allRows, activeTopic, searchQuery);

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
        cols={{
          date: t("index.cols.date"),
          id: t("index.cols.id"),
          title: t("index.cols.title"),
          topic: t("index.cols.topic"),
          readTime: t("index.cols.readTime"),
        }}
        empty={{
          alt: t("index.emptyAlt"),
          title: t("index.emptyTitle"),
          body: t("index.emptyBody"),
          resetLabel: t("index.resetFilter"),
        }}
      />
    </>
  );
};

export default NotesPage;
