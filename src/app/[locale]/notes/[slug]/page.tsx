import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cache } from "react";
import { BackToTop } from "@/components/ui/back-to-top";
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
  buildBreadcrumbJsonLd,
  buildLocalizedPath,
  buildPageOpenGraph,
  buildPageTwitter,
  buildTechArticleJsonLd,
} from "@/lib/seo";
import { NOTE_TOPICS, type NoteTopic } from "@/server/contracts";
import { createDbClient } from "@/server/db/client";
import { type NoteRow, notes } from "@/server/db/schema/note";
import { logger } from "@/server/logger";

const TOPIC_SET = new Set<string>(NOTE_TOPICS);
const LANG_SET = new Set<string>(["typescript", "tsx", "bash", "json", "sql", "yaml"]);

const toNoteTopic = (raw: string): NoteTopic =>
  TOPIC_SET.has(raw) ? (raw as NoteTopic) : "distributed-systems";

const toCodeLang = (raw: string | null): SupportedCodeLang =>
  raw !== null && LANG_SET.has(raw) ? (raw as SupportedCodeLang) : "typescript";

type NoteFetchResult =
  | { readonly status: "ok"; readonly note: NoteRow }
  | { readonly status: "not_found" }
  | { readonly status: "error" };

const fetchNoteBySlug = cache(async (slug: string): Promise<NoteFetchResult> => {
  try {
    const db = createDbClient();
    const rows = await db.select().from(notes).where(eq(notes.slug, slug)).limit(1);
    const row = rows[0];
    return row !== undefined ? { status: "ok", note: row } : { status: "not_found" };
  } catch (error) {
    logger.error({ err: error, slug }, "Failed to fetch note essay from PostgreSQL");
    return { status: "error" };
  }
});

interface NoteEssayPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

export const generateMetadata = async ({ params }: NoteEssayPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const result = await fetchNoteBySlug(slug);
  if (result.status !== "ok") {
    return {};
  }
  const note = result.note;
  const title = `${locale === "de" ? note.titleDe : note.titleEn} — James Henderson`;
  const description = locale === "de" ? note.summaryDe : note.summaryEn;
  const route = `/notes/${note.slug}`;

  return {
    title,
    description,
    alternates: buildAlternates(locale, route),
    openGraph: buildPageOpenGraph(locale, route, title, description, "article", {
      publishedTime: note.publishedAt,
      modifiedTime: note.updatedAt.toISOString(),
    }),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const NoteEssayPage = async ({ params }: NoteEssayPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const result = await fetchNoteBySlug(slug);
  if (result.status === "not_found") {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "notes" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  if (result.status === "error") {
    return (
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs text-ink-muted">503</p>
          <h1 className="mt-2 text-2xl font-medium text-ink">
            {locale === "de"
              ? "Notiz vorübergehend nicht verfügbar"
              : "Note temporarily unavailable"}
          </h1>
          <p className="mt-3 text-sm text-ink-body">
            {locale === "de"
              ? "Die Verbindung zur Datenbank konnte nicht aufgebaut werden. Bitte aktualisieren Sie die Seite in Kürze."
              : "Could not connect to the database to load this note. Please refresh the page shortly."}
          </p>
        </div>
      </section>
    );
  }

  const note = result.note;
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
  const origin = siteUrl?.origin ?? "https://jameshendersondev.com";

  const breadcrumbs = buildBreadcrumbJsonLd([
    {
      name: locale === "de" ? "Startseite" : "Home",
      item: `${origin}${buildLocalizedPath(locale, "/")}`,
    },
    {
      name: locale === "de" ? "Notizen" : "Notes",
      item: `${origin}${buildLocalizedPath(locale, "/notes")}`,
    },
    {
      name: title,
      item: `${origin}${buildLocalizedPath(locale, `/notes/${note.slug}`)}`,
    },
  ]);

  return (
    <>
      <JsonLd
        data={buildTechArticleJsonLd({
          origin,
          url: `${origin}${buildLocalizedPath(locale, `/notes/${note.slug}`)}`,
          title,
          summary,
          publishedAt: note.publishedAt,
          updatedAt: note.updatedAt.toISOString(),
          locale,
        })}
      />
      <JsonLd data={breadcrumbs} />

      <MonographHeader
        backLabel={t("essay.backToNotes")}
        printLabel={t("essay.printNote")}
        seriesLabel={`${t("essay.seriesPrefix")} · ${topicLabel}`}
        title={title}
        summary={summary}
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
      <BackToTop />
    </>
  );
};

export default NoteEssayPage;
