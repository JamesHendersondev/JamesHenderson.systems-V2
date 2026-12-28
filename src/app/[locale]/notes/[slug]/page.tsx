import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { SupportedCodeLang } from "@/components/ui/code-block";
import { JsonLd } from "@/components/ui/json-ld";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl } from "@/config/site";
import { EssayFooterNav } from "@/features/notes/components/essay-footer-nav";
import { MonographHeader } from "@/features/notes/components/monograph-header";
import { TufteEssay } from "@/features/notes/components/tufte-essay";
import { routing } from "@/i18n/routing";
import {
  buildAlternates,
  buildLocalizedPath,
  buildPageOpenGraph,
  buildPageTwitter,
  buildTechArticleJsonLd,
} from "@/lib/seo";
import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const TOPIC_SET = new Set<string>(NOTE_TOPICS);
const LANG_SET = new Set<string>(["typescript", "tsx", "bash", "json", "sql", "yaml"]);

const toNoteTopic = (raw: string): NoteTopic =>
  TOPIC_SET.has(raw) ? (raw as NoteTopic) : "distributed-systems";

const toCodeLang = (raw: string | null): SupportedCodeLang =>
  raw !== null && LANG_SET.has(raw) ? (raw as SupportedCodeLang) : "typescript";

interface NoteEssayPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

const fetchNoteBySlug = async (slug: string) => {
  try {
    const db = createDbClient();
    const rows = await db.select().from(notes).where(eq(notes.slug, slug)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    logger.error({ err: error, slug }, "Failed to fetch note essay from PostgreSQL");
    return null;
  }
};

export const generateMetadata = async ({ params }: NoteEssayPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const note = await fetchNoteBySlug(slug);
  if (note === null) {
    return {};
  }
  const title = `${locale === "de" ? note.titleDe : note.titleEn} — James Henderson`;
  const description = locale === "de" ? note.summaryDe : note.summaryEn;
  const route = `/notes/${note.slug}`;

  return {
    title,
    description,
    alternates: buildAlternates(locale, route),
    openGraph: buildPageOpenGraph(locale, route, title, description, "article"),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const NoteEssayPage = async ({ params }: NoteEssayPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const note = await fetchNoteBySlug(slug);
  if (note === null) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "notes" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const topic = toNoteTopic(note.topic);
  const topicLabel = t(`index.topics.${topic}`);
  const related =
    note.relatedCaseStudySlug !== null
      ? featuredProjects.find((p) => p.slug === note.relatedCaseStudySlug)
      : undefined;

  const title = locale === "de" ? note.titleDe : note.titleEn;
  const summary = locale === "de" ? note.summaryDe : note.summaryEn;
  const sidenote = locale === "de" ? note.sidenoteDe : note.sidenoteEn;
  const codeLang = toCodeLang(note.codeLang);
  const siteUrl = getSiteUrl();

  return (
    <>
      {siteUrl !== null ? (
        <JsonLd
          data={buildTechArticleJsonLd({
            origin: siteUrl.origin,
            url: `${siteUrl.origin}${buildLocalizedPath(locale, `/notes/${note.slug}`)}`,
            title,
            summary,
            publishedAt: note.publishedAt,
            locale,
          })}
        />
      ) : null}

      <MonographHeader
        backLabel={t("essay.backToNotes")}
        printLabel={t("essay.printNote")}
        seriesLabel={`${t("essay.seriesPrefix")} · ${topicLabel}`}
        title={title}
        publishedAt={note.publishedAt}
        readTimeLabel={`${note.readTimeMinutes} ${t("essay.minReadSuffix")}`}
      />
      <TufteEssay
        paragraphOne={locale === "de" ? note.p1De : note.p1En}
        paragraphTwo={locale === "de" ? note.p2De : note.p2En}
        sidenoteHeading={t("essay.sidenoteHeading")}
        {...(sidenote !== null ? { sidenoteBody: sidenote } : {})}
        {...(note.codeSnippet !== null
          ? {
              codeSnippet: {
                filename:
                  note.codeFilename ??
                  `${note.slug}.${codeLang === "typescript" ? "ts" : codeLang}`,
                lang: codeLang,
                code: note.codeSnippet,
              },
            }
          : {})}
        copyLabels={{
          copy: tCommon("codeBlock.copy"),
          copied: tCommon("codeBlock.copied"),
          failed: tCommon("codeBlock.copyFailed"),
        }}
      />
      <EssayFooterNav
        {...(related !== undefined
          ? {
              relatedLabel: t("essay.relatedStudyLabel"),
              relatedTitle: related.name,
              relatedSlug: related.slug,
            }
          : {})}
        backLabel={t("essay.backToNotes")}
        ctaPrompt={t("essay.ctaPrompt")}
        ctaLink={t("essay.ctaLink")}
      />
    </>
  );
};

export default NoteEssayPage;
