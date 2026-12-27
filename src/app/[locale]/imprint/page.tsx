import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionIndex } from "@/components/ui/section-index";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

const OFFICIAL_JURISDICTION_ADDRESS = "Colombo 00700, Western Province, Sri Lanka";

interface ImprintPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: ImprintPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("imprint.metaTitle");
  const description = t("imprint.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/imprint"),
    openGraph: buildPageOpenGraph(locale, "/imprint", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const ImprintPage = async ({ params }: ImprintPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl space-y-10 px-5 sm:px-8 lg:px-16">
        <SectionIndex
          index={t("imprint.indexNum")}
          label={t("imprint.eyebrow")}
          heading={t("imprint.title")}
          headingLevel="h1"
        />

        <dl className="rounded-sm border border-rule bg-surface text-sm">
          <div className="border-b border-rule p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.operatorLabel")}</dt>
            <dd className="mt-1.5 font-medium text-ink">{t("imprint.operatorValue")}</dd>
          </div>
          <div className="border-b border-rule p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.emailLabel")}</dt>
            <dd className="mt-1.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-signal-text hover:underline"
              >
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div className="border-b border-rule p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.addressLabel")}</dt>
            <dd className="mt-1.5 font-mono text-xs text-ink-body">
              {OFFICIAL_JURISDICTION_ADDRESS}
            </dd>
          </div>
          <div className="p-5">
            <dt className="font-mono text-xs text-ink-muted">{t("imprint.locationLabel")}</dt>
            <dd className="mt-1.5 text-ink-body">{t("imprint.locationValue")}</dd>
          </div>
        </dl>

        <div className="rounded-sm border border-rule bg-canvas-subtle/60 p-6">
          <h2 className="text-base font-semibold text-ink">{t("imprint.noteTitle")}</h2>
          <p className="mt-2 text-sm leading-[1.68] text-ink-body">{t("imprint.noteBody")}</p>
        </div>
      </div>
    </section>
  );
};

export default ImprintPage;
