import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { featuredProjects } from "@/config/projects";
import { EssayFooterNav } from "@/features/notes/components/essay-footer-nav";
import { MonographHeader } from "@/features/notes/components/monograph-header";
import { TufteEssay } from "@/features/notes/components/tufte-essay";
import { getNoteBySlug, LAB_NOTES } from "@/features/notes/data/notes";
import { routing } from "@/i18n/routing";

export const instant = false;

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) => LAB_NOTES.map((note) => ({ locale, slug: note.slug })));

interface NoteEssayPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

export const generateMetadata = async ({ params }: NoteEssayPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const note = getNoteBySlug(slug);
  if (note === null) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "notes" });
  return {
    title: `${t(`entries.${note.i18nKey}.title`)} — James Henderson`,
    description: t(`entries.${note.i18nKey}.summary`),
  };
};

const NoteEssayPage = async ({ params }: NoteEssayPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const note = getNoteBySlug(slug);
  if (note === null) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "notes" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const related = featuredProjects.find((p) => p.slug === note.relatedCaseStudySlug);
  const topicLabel = t(`index.topics.${note.topic}`);

  return (
    <>
      <MonographHeader
        backLabel={t("essay.backToNotes")}
        printLabel={t("essay.printNote")}
        seriesLabel={`${t("essay.seriesPrefix")} ${note.id} · ${topicLabel}`}
        title={t(`entries.${note.i18nKey}.title`)}
        publishedAt={note.publishedAt}
        readTimeLabel={`${note.readTimeMinutes} ${t("essay.minReadSuffix")}`}
      />
      <TufteEssay
        paragraphOne={t(`entries.${note.i18nKey}.p1`)}
        paragraphTwo={t(`entries.${note.i18nKey}.p2`)}
        sidenoteHeading={t("essay.sidenoteHeading")}
        sidenoteBody={t(`entries.${note.i18nKey}.sidenote`)}
        codeSnippet={note.codeSnippet}
        copyLabels={{
          copy: tCommon("codeBlock.copy"),
          copied: tCommon("codeBlock.copied"),
          failed: tCommon("codeBlock.copyFailed"),
        }}
      />
      <EssayFooterNav
        relatedLabel={t("essay.relatedStudyLabel")}
        relatedTitle={related?.name ?? note.relatedCaseStudySlug}
        relatedSlug={note.relatedCaseStudySlug}
        backLabel={t("essay.backToNotes")}
        ctaPrompt={t("essay.ctaPrompt")}
        ctaLink={t("essay.ctaLink")}
      />
    </>
  );
};

export default NoteEssayPage;
