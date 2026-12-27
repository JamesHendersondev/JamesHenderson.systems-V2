import type { Metadata } from "next";
import Image from "next/image";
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
import { ImprovementTable } from "@/features/work/components/improvement-table";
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
  buildPageTwitter,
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
    twitter: buildPageTwitter(locale, title, description),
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
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <article className="min-w-0 wrap-break-word rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            {t("dossier.overviewHeading")}
          </h2>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
            {t(`studies.${key}.overviewBody`)}
          </p>
        </article>

        <article className="min-w-0 wrap-break-word rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            {t("dossier.problemHeading")}
          </h2>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
            {t(`studies.${key}.problemBody`)}
          </p>
        </article>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <article className="min-w-0 wrap-break-word rounded-sm border border-rule border-l-2 border-l-signal bg-canvas-subtle/60 p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-signal-text">
            {t("dossier.contributionHeading")}
          </p>
          <p className="mt-3 text-sm leading-[1.68] text-pretty text-ink-body">
            {t(`studies.${key}.contributionBody`)}
          </p>
          <p className="mt-4 border-t border-rule-subtle pt-3 text-xs leading-relaxed text-ink-muted">
            {t(`studies.${key}.thirdPartyNote`)}
          </p>
        </article>

        <article className="min-w-0 wrap-break-word rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-verified">
            {t("dossier.impactHeading")}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
            {t(`studies.${key}.whyHeading`)}
          </h3>
          <p className="mt-2.5 text-sm leading-[1.68] text-pretty text-ink-body">
            {t(`studies.${key}.impactBody`)}
          </p>
        </article>
      </div>

      {study.evolutionPlatePath !== null ? (
        <div className="grid grid-cols-1 items-center gap-8 rounded-sm border border-rule bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0 wrap-break-word space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {t("dossier.evolutionEyebrow")}
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              {t(`studies.${key}.whyHeading`)}
            </h2>
            <p className="text-sm leading-[1.68] text-pretty text-ink-body sm:text-base">
              {t(`studies.${key}.whyBody`)}
            </p>
          </div>
          <figure className="overflow-hidden rounded-xs border border-rule bg-canvas-subtle p-1">
            <div className="aspect-video overflow-hidden rounded-xs">
              <Image
                src={study.evolutionPlatePath}
                alt={`${studyTitle} V1 — ${t("directory.plateAltSuffix")}`}
                width={1344}
                height={756}
                sizes="(max-width: 1023px) 90vw, 400px"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-2 py-1.5 font-mono text-[11px] text-ink-muted">
              {t("dossier.evolutionCaption")}
            </figcaption>
          </figure>
        </div>
      ) : (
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
      )}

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
    <div className="space-y-8">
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

      {study.secondarySchematic !== null ? (
        <div className="rounded-sm border border-rule bg-surface p-5 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            {t("dossier.previousArchLabel")}
          </p>
          <p className="mt-1 text-sm text-ink-body">{t("dossier.previousArchHint")}</p>
          <div className="mx-auto mt-6 max-w-2xl">
            {renderSchematic(study.secondarySchematic, `${studyTitle} V1`, studySummary)}
          </div>
        </div>
      ) : null}
    </div>
  );

  const decisionsPanel = (
    <div className="space-y-10">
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

      <ImprovementTable
        heading={t("dossier.improvementsHeading")}
        subtitle={t("dossier.improvementsSubtitle")}
        cols={{
          problem: t("dossier.improvementCols.problem"),
          rootCause: t("dossier.improvementCols.rootCause"),
          solution: t("dossier.improvementCols.solution"),
          verification: t("dossier.improvementCols.verification"),
          evidence: t("dossier.improvementCols.evidence"),
        }}
        rows={[
          {
            id: "i1",
            problem: t(`studies.${key}.improvements.i1.problem`),
            rootCause: t(`studies.${key}.improvements.i1.rootCause`),
            solution: t(`studies.${key}.improvements.i1.solution`),
            verification: t(`studies.${key}.improvements.i1.verification`),
            evidence: t(`studies.${key}.improvements.i1.evidence`),
            status: t(`studies.${key}.improvements.i1.status`),
          },
          {
            id: "i2",
            problem: t(`studies.${key}.improvements.i2.problem`),
            rootCause: t(`studies.${key}.improvements.i2.rootCause`),
            solution: t(`studies.${key}.improvements.i2.solution`),
            verification: t(`studies.${key}.improvements.i2.verification`),
            evidence: t(`studies.${key}.improvements.i2.evidence`),
            status: t(`studies.${key}.improvements.i2.status`),
          },
        ]}
      />
    </div>
  );

  const testsPanel = (
    <VerificationAndRetro
      testsHeading={t("dossier.testsHeading")}
      testBadge={study.project.testSummary}
      verificationSummary={t(`studies.${key}.verificationSummary`)}
      qualityLayersHeading={t("dossier.qualityLayersHeading")}
      qualityLayers={[
        {
          label: t("dossier.qualityLabels.unit"),
          detail: t(`studies.${key}.quality.unit`),
        },
        {
          label: t("dossier.qualityLabels.integration"),
          detail: t(`studies.${key}.quality.integration`),
        },
        {
          label: t("dossier.qualityLabels.e2e"),
          detail: t(`studies.${key}.quality.e2e`),
        },
        {
          label: t("dossier.qualityLabels.ci"),
          detail: t(`studies.${key}.quality.ci`),
        },
      ]}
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
        liveLabel={t("dossier.liveLabel")}
        liveUrl={study.project.liveUrl}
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
