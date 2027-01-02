import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

const PRIVACY_UPDATED_ISO = "2027-01-02";

interface PrivacyPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: PrivacyPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("privacy.metaTitle");
  const description = t("privacy.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    openGraph: buildPageOpenGraph(locale, "/privacy", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const PrivacyPage = async ({ params }: PrivacyPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });

  const clauses = (["c1", "c2", "c3", "c4", "c5"] as const).map((key) => ({
    key,
    num: t(`privacy.clauses.${key}.num`),
    title: t(`privacy.clauses.${key}.title`),
    body: t(`privacy.clauses.${key}.body`),
  }));

  return (
    <>
      <section className="pt-14 pb-10 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-16">
          <DraftReveal immediate distance={8} className="min-w-0 space-y-4">
            <SectionIndex
              index={t("privacy.indexNum")}
              label={t("privacy.eyebrow")}
              heading={t("privacy.title")}
              headingLevel="h1"
            />
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {t("privacy.updatedLabel")}:{" "}
              <time dateTime={PRIVACY_UPDATED_ISO}>{PRIVACY_UPDATED_ISO}</time>
            </p>
          </DraftReveal>

          <figure className="mx-auto w-full max-w-60 overflow-hidden rounded-sm border border-rule bg-surface p-1.5 md:mx-0 md:ml-auto md:max-w-72">
            <div className="aspect-4/3 overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
              <Image
                src="/images/plates/security-shield-prism.webp"
                alt={t("privacy.plateAlt")}
                width={1152}
                height={864}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 288px"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {clauses.map((clause) => (
              <article
                key={clause.key}
                className="rounded-sm border border-rule bg-surface p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-ink-muted tabular-nums">{clause.num}</span>
                <h2 className="mt-2.5 text-lg font-semibold text-ink">{clause.title}</h2>
                <p className="mt-2.5 text-sm leading-[1.68] text-ink-body">{clause.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPage;
