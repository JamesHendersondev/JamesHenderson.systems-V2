import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthGateSvg } from "@/components/schematics/auth-gate-svg";
import { CommitPipelineSvg } from "@/components/schematics/commit-pipeline-svg";
import { MonorepoTopologySvg } from "@/components/schematics/monorepo-topology-svg";
import { OutboxRelaySvg } from "@/components/schematics/outbox-relay-svg";
import { UnifiedWorkerSvg } from "@/components/schematics/unified-worker-svg";
import { JsonLd } from "@/components/ui/json-ld";
import { featuredProjects } from "@/config/projects";
import { getSiteUrl } from "@/config/site";
import { AdrTable } from "@/features/work/components/adr-table";
import { DossierHeader } from "@/features/work/components/dossier-header";
import { DossierTabs } from "@/features/work/components/dossier-tabs";
import { FailureModesSection } from "@/features/work/components/failure-modes-section";
import { InteractiveSchematic } from "@/features/work/components/interactive-schematic";
import { NextStudyNav } from "@/features/work/components/next-study-nav";
import { VerificationAndRetro } from "@/features/work/components/verification-and-retro";
import {
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
  type SchematicKind,
} from "@/features/work/data/case-studies";
import { routing } from "@/i18n/routing";
import {
  buildAlternates,
  buildCreativeWorkJsonLd,
  buildLocalizedPath,
  buildPageOpenGraph,
} from "@/lib/seo";

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) =>
    featuredProjects.map((project) => ({ locale, slug: project.slug })),
  );

interface CaseStudyPageProps {
  readonly params: Promise<{ readonly locale: string; readonly slug: string }>;
}

const renderSchematic = (kind: SchematicKind, title: string, description: string) => {
  switch (kind) {
    case "auth-gate":
      return <AuthGateSvg title={title} description={description} />;
    case "outbox-relay":
      return <OutboxRelaySvg title={title} description={description} />;
    case "commit-pipeline":
      return <CommitPipelineSvg title={title} description={description} />;
    case "monorepo-topology":
      return <MonorepoTopologySvg title={title} description={description} />;
    case "unified-worker":
      return <UnifiedWorkerSvg title={title} description={description} />;
  }
};

export const generateMetadata = async ({ params }: CaseStudyPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const study = getCaseStudyBySlug(slug);
  if (study === null) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "work" });
  const title = `${t(`studies.${study.i18nKey}.title`)} — James Henderson`;
  const description = t(`studies.${study.i18nKey}.summary`);
  const route = `/work/${study.project.slug}`;

  return {
    title,
    description,
    alternates: buildAlternates(locale, route),
    openGraph: buildPageOpenGraph(locale, route, title, description, "article"),
  };
};

const CaseStudyPage = async ({ params }: CaseStudyPageProps) => {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const study = getCaseStudyBySlug(slug);
  if (study === null) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "work" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const key = study.i18nKey;
  const { prev, next } = getAdjacentCaseStudies(study.project.slug);
  const siteUrl = getSiteUrl();
  const studyTitle = t(`studies.${key}.title`);
  const studySummary = t(`studies.${key}.summary`);

  const overviewPanel = (
    <div className="space-y-8">
      <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          {t("dossier.overviewHeading")}
        </h2>
        <p className="mt-3 max-w-[68ch] text-base leading-[1.68] text-pretty text-ink-body">
          {t(`studies.${key}.overviewBody`)}
        </p>
      </div>

      <div className="rounded-sm border border-rule border-l-2 border-l-signal bg-canvas-subtle/60 p-6 sm:p-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-signal-text">
          {t("dossier.whySectionLabel")}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
          {t(`studies.${key}.whyHeading`)}
        </h3>
        <p className="mt-3 max-w-[68ch] text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
          {t(`studies.${key}.whyBody`)}
        </p>
      </div>

      <FailureModesSection
        heading={t("dossier.failureHeading")}
        failureTitle={t(`studies.${key}.failureTitle`)}
        failureBody={t(`studies.${key}.failureBody`)}
        filename={study.codeSnippet.filename}
        lang={study.codeSnippet.lang}
        code={study.codeSnippet.code}
        copyLabels={{
          copy: tCommon("codeBlock.copy"),
          copied: tCommon("codeBlock.copied"),
          failed: tCommon("codeBlock.copyFailed"),
        }}
      />
    </div>
  );

  const architecturePanel = (
    <InteractiveSchematic
      heading={t("dossier.schematicHeading")}
      hint={t("dossier.schematicHint")}
      contractLabel={t("dossier.nodeContractLabel")}
      failureLabel={t("dossier.nodeFailureLabel")}
      nodes={[
        {
          id: "n1",
          label: t(`studies.${key}.nodes.n1.label`),
          contract: t(`studies.${key}.nodes.n1.contract`),
          failure: t(`studies.${key}.nodes.n1.failure`),
        },
        {
          id: "n2",
          label: t(`studies.${key}.nodes.n2.label`),
          contract: t(`studies.${key}.nodes.n2.contract`),
          failure: t(`studies.${key}.nodes.n2.failure`),
        },
        {
          id: "n3",
          label: t(`studies.${key}.nodes.n3.label`),
          contract: t(`studies.${key}.nodes.n3.contract`),
          failure: t(`studies.${key}.nodes.n3.failure`),
        },
      ]}
      svg={renderSchematic(study.schematic, studyTitle, studySummary)}
    />
  );

  const decisionsPanel = (
    <AdrTable
      heading={t("dossier.decisionsHeading")}
      cols={{
        decision: t("dossier.adrCols.decision"),
        chosenOver: t("dossier.adrCols.chosenOver"),
        reason: t("dossier.adrCols.reason"),
        tradeOff: t("dossier.adrCols.tradeOff"),
      }}
      rows={[
        {
          id: "a1",
          decision: t(`studies.${key}.adrs.a1.decision`),
          chosenOver: t(`studies.${key}.adrs.a1.chosenOver`),
          reason: t(`studies.${key}.adrs.a1.reason`),
          tradeOff: t(`studies.${key}.adrs.a1.tradeOff`),
        },
        {
          id: "a2",
          decision: t(`studies.${key}.adrs.a2.decision`),
          chosenOver: t(`studies.${key}.adrs.a2.chosenOver`),
          reason: t(`studies.${key}.adrs.a2.reason`),
          tradeOff: t(`studies.${key}.adrs.a2.tradeOff`),
        },
        {
          id: "a3",
          decision: t(`studies.${key}.adrs.a3.decision`),
          chosenOver: t(`studies.${key}.adrs.a3.chosenOver`),
          reason: t(`studies.${key}.adrs.a3.reason`),
          tradeOff: t(`studies.${key}.adrs.a3.tradeOff`),
        },
      ]}
    />
  );

  const testsPanel = (
    <VerificationAndRetro
      testsHeading={t("dossier.testsHeading")}
      testBadge={study.project.testSummary}
      verificationSummary={t(`studies.${key}.verificationSummary`)}
      retroHeading={t("dossier.retroHeading")}
      retroBody={t(`studies.${key}.retro`)}
    />
  );

  return (
    <>
      {siteUrl !== null ? (
        <JsonLd
          data={buildCreativeWorkJsonLd({
            origin: siteUrl.origin,
            url: `${siteUrl.origin}${buildLocalizedPath(locale, `/work/${study.project.slug}`)}`,
            title: studyTitle,
            summary: studySummary,
            year: study.year,
            repoUrl: study.project.repoUrl,
          })}
        />
      ) : null}

      <DossierHeader
        index={study.project.index}
        backLabel={t("dossier.backToWork")}
        printLabel={t("dossier.printSheet")}
        title={studyTitle}
        headline={t(`studies.${key}.headline`)}
        summary={studySummary}
        platePath={study.project.platePath}
        plateAlt={`${study.project.name} — ${t("directory.plateAltSuffix")}`}
        roleLabel={t("dossier.roleLabel")}
        roleValue={t(`studies.${key}.role`)}
        typeLabel={t("dossier.typeLabel")}
        typeValue={t(`studies.${key}.projectType`)}
        yearLabel={t("dossier.yearLabel")}
        yearValue={study.year}
        stackLabel={t("dossier.stackLabel")}
        stackValue={study.project.stackSummary}
        testsLabel={t("dossier.testsLabel")}
        testsValue={study.project.testSummary}
        repoLabel={t("dossier.repoLabel")}
        repoUrl={study.project.repoUrl}
      />
      <DossierTabs
        tablistLabel={t("dossier.tabsLabel")}
        labels={{
          overview: t("dossier.tabs.overview"),
          architecture: t("dossier.tabs.architecture"),
          decisions: t("dossier.tabs.decisions"),
          tests: t("dossier.tabs.tests"),
        }}
        overview={overviewPanel}
        architecture={architecturePanel}
        decisions={decisionsPanel}
        tests={testsPanel}
      />
      <NextStudyNav
        prevLabel={t("dossier.prevLabel")}
        prevTitle={t(`studies.${prev.i18nKey}.title`)}
        prevSlug={prev.project.slug}
        nextLabel={t("dossier.nextLabel")}
        nextTitle={t(`studies.${next.i18nKey}.title`)}
        nextSlug={next.project.slug}
        ctaPrompt={t("dossier.ctaPrompt")}
        ctaLink={t("dossier.ctaLink")}
      />
    </>
  );
};

export default CaseStudyPage;
