import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { featuredProjects } from "@/config/projects";
import { ArchitectureDiffSlider } from "@/features/work/components/architecture-diff-slider";
import { DirectoryHeader } from "@/features/work/components/directory-header";
import { InlineCtaStrip } from "@/features/work/components/inline-cta-strip";
import { WorkCardGrid } from "@/features/work/components/work-card-grid";
import { filterProjectsByDomain, parseWorkFilterDomain } from "@/features/work/lib/work-filter";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface WorkPageProps {
  readonly params: Promise<{ readonly locale: string }>;
  readonly searchParams: Promise<{
    readonly domain?: string | readonly string[];
  }>;
}

export const generateMetadata = async ({ params }: WorkPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "work" });
  const title = t("directory.metaTitle");
  const description = t("directory.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/work"),
    openGraph: buildPageOpenGraph(locale, "/work", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const WorkPage = async ({ params, searchParams }: WorkPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const query = await searchParams;
  const activeDomain = parseWorkFilterDomain(query.domain);
  const visibleProjects = filterProjectsByDomain(featuredProjects, activeDomain);
  const t = await getTranslations({ locale, namespace: "work" });

  return (
    <>
      <DirectoryHeader
        index={t("directory.index")}
        eyebrow={t("directory.eyebrow")}
        title={t("directory.title")}
        subtitle={t("directory.subtitle")}
        repoCount={t("directory.repoCount")}
        activeDomain={activeDomain}
        filterLabels={{
          filterLabel: t("directory.filterLabel"),
          all: t("directory.filters.all"),
          "auth-edge": t("directory.filters.authEdge"),
          backend: t("directory.filters.backend"),
          cli: t("directory.filters.cli"),
          web: t("directory.filters.web"),
        }}
      />
      <WorkCardGrid
        projects={visibleProjects}
        labels={{
          readCaseStudy: t("directory.readCaseStudy"),
          sourceRepo: t("directory.sourceRepo"),
          liveDemo: t("directory.liveDemo"),
          plateAltSuffix: t("directory.plateAltSuffix"),
          emptyTitle: t("directory.emptyTitle"),
          emptyBody: t("directory.emptyBody"),
          resetFilter: t("directory.resetFilter"),
          flagshipLabel: t("directory.flagshipLabel"),
          galleryLabel: t("directory.galleryLabel"),
          evolutionLabel: t("directory.evolutionLabel"),
          evolutionSubtitle: t("directory.evolutionSubtitle"),
          descriptions: {
            "axiom-auth": t("directory.descriptions.axiomAuth"),
            "sonderix-core": t("directory.descriptions.sonderixCore"),
            "ai-commit": t("directory.descriptions.aiCommit"),
            "james-systems": t("directory.descriptions.jamesSystems"),
            "james-systems-v2": t("directory.descriptions.jamesSystemsV2"),
          },
          keyFixes: {
            "axiom-auth": t("directory.keyFixes.axiomAuth"),
            "sonderix-core": t("directory.keyFixes.sonderixCore"),
            "ai-commit": t("directory.keyFixes.aiCommit"),
            "james-systems": t("directory.keyFixes.jamesSystems"),
            "james-systems-v2": t("directory.keyFixes.jamesSystemsV2"),
          },
          statuses: {
            activeDev: t("directory.statuses.activeDev"),
            referenceBuild: t("directory.statuses.referenceBuild"),
            releasedCli: t("directory.statuses.releasedCli"),
            archivedLive: t("directory.statuses.archivedLive"),
            liveSite: t("directory.statuses.liveSite"),
          },
          domains: {
            "auth-edge": t("directory.domains.authEdge"),
            backend: t("directory.domains.backend"),
            cli: t("directory.domains.cli"),
            web: t("directory.domains.web"),
          },
        }}
      />
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <ArchitectureDiffSlider locale={locale} />
        </div>
      </section>
      <InlineCtaStrip
        title={t("directory.ctaTitle")}
        body={t("directory.ctaBody")}
        processLabel={t("directory.ctaProcess")}
        contactLabel={t("directory.ctaContact")}
      />
    </>
  );
};

export default WorkPage;
