import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DirectoryHeader } from "@/features/work/components/directory-header";
import { parseWorkFilterDomain } from "@/features/work/lib/work-filter";
import { routing } from "@/i18n/routing";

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
  return {
    title: t("directory.metaTitle"),
    description: t("directory.metaDescription"),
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
  const t = await getTranslations({ locale, namespace: "work" });

  return (
    <DirectoryHeader
      index={t("directory.index")}
      eyebrow={t("directory.eyebrow")}
      title={t("directory.title")}
      subtitle={t("directory.subtitle")}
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
  );
};

export default WorkPage;
