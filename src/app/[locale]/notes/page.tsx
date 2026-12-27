import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NotesHeader } from "@/features/notes/components/notes-header";
import { parseNoteTopic, parseSearchQuery } from "@/features/notes/lib/notes-filter";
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

  return (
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
  );
};

export default NotesPage;
