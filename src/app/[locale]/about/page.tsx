import { Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { toSafeHref } from "@/lib/safe-href";
import {
  buildAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  buildPersonWebsiteJsonLd,
} from "@/lib/seo";

interface AboutPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AboutPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("about.metaTitle");
  const description = t("about.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/about"),
    openGraph: buildPageOpenGraph(locale, "/about", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const AboutPage = async ({ params }: AboutPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });
  const resumeHref = toSafeHref(siteConfig.links.resumePdf);
  const githubHref = toSafeHref(siteConfig.links.github);
  const linkedinHref = toSafeHref(siteConfig.links.linkedin);
  const siteUrl = getSiteUrl();

  const timeline = (["t1", "t2", "t3", "t4", "t5"] as const).map((key) => ({
    key,
    period: t(`about.timeline.${key}.period`),
    title: t(`about.timeline.${key}.title`),
    body: t(`about.timeline.${key}.body`),
  }));

  const principles = (["p1", "p2", "p3", "p4"] as const).map((key) => ({
    key,
    num: t(`about.principles.${key}.num`),
    title: t(`about.principles.${key}.title`),
    body: t(`about.principles.${key}.body`),
  }));

  const certs = (["c1", "c2", "c3", "c4"] as const).map((key) => ({
    key,
    title: t(`about.certifications.${key}.title`),
    meta: t(`about.certifications.${key}.meta`),
  }));

  return (
    <>
      {siteUrl !== null ? <JsonLd data={buildPersonWebsiteJsonLd(siteUrl.origin)} /> : null}

      <section className="py-14 sm:py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:px-12">
          <aside className="space-y-6 lg:sticky lg:top-24">
            <figure className="surface-elevated overflow-hidden rounded-2xl border border-rule bg-surface p-2">
              <div className="aspect-4/5 overflow-hidden rounded-lg bg-canvas-subtle">
                <Image
                  src="/images/james.webp"
                  alt={t("about.portraitAlt")}
                  width={680}
                  height={850}
                  preload
                  fetchPriority="high"
                  sizes="320px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-2 pt-3 pb-1 font-mono text-[11px] text-ink-muted">
                <span>{t("about.portraitCaption")}</span>
              </figcaption>
            </figure>

            <dl className="border-y border-rule text-xs">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                <dt className="font-mono text-ink-muted">{t("about.baseLabel")}</dt>
                <dd className="text-right text-ink">{t("about.baseValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                <dt className="font-mono text-ink-muted">{t("about.tzLabel")}</dt>
                <dd className="text-right text-ink">
                  <ColomboClock />
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-ink-muted">{t("about.linksLabel")}</dt>
                <dd className="flex items-center gap-3 text-right">
                  {githubHref !== null ? (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-signal-text hover:underline"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  {linkedinHref !== null ? (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-signal-text hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>

            {resumeHref !== null ? (
              <Button asChild size="md" variant="primary" className="w-full">
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="James_Henderson_Resume.pdf"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>{t("about.resumeCta")}</span>
                </a>
              </Button>
            ) : null}
          </aside>

          <div className="min-w-0 space-y-16">
            <DraftReveal immediate distance={8} className="space-y-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                {t("about.indexNum")} · {t("about.eyebrow")}
              </p>
              <h1 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.035em] text-balance text-ink">
                {t("about.title")}
              </h1>
              <p className="max-w-[60ch] text-base leading-[1.68] text-pretty text-ink-body sm:text-lg">
                {t("about.thesis")}
              </p>
            </DraftReveal>

            <div className="grid grid-cols-1 gap-8 border-t border-rule pt-10 md:grid-cols-2">
              <div className="space-y-2.5">
                <h2 className="text-xl font-medium tracking-tight text-ink">
                  {t("about.story.heading")}
                </h2>
                <p className="text-sm leading-[1.7] text-ink-body">{t("about.story.p1")}</p>
              </div>
              <div className="space-y-2.5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  {t("about.story.disciplineLabel")}
                </p>
                <p className="text-sm leading-[1.7] text-ink-body">{t("about.story.p2")}</p>
              </div>
            </div>

            <div className="border-t border-rule pt-10">
              <h2 className="text-2xl font-medium tracking-tight text-ink">
                {t("about.timelineHeading")}
              </h2>
              <ol className="mt-8 space-y-8 border-l border-rule pl-6">
                {timeline.map((item) => (
                  <li key={item.key} className="relative space-y-1.5">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-7.25 h-2.5 w-2.5 rounded-full border border-signal bg-canvas"
                    />
                    <p className="font-mono text-xs text-ink-muted tabular-nums">{item.period}</p>
                    <h3 className="text-lg font-medium text-ink">{item.title}</h3>
                    <p className="max-w-[65ch] text-sm leading-[1.68] text-ink-body">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-rule pt-10">
              <h2 className="text-2xl font-medium tracking-tight text-ink">
                {t("about.principlesHeading")}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                {principles.map((item) => (
                  <article key={item.key} className="border-t border-rule-subtle pt-4">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="mt-2 text-lg font-medium text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-[1.65] text-ink-body">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="border-t border-rule pt-10">
              <h2 className="text-2xl font-medium tracking-tight text-ink">
                {t("about.certificationsHeading")}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {t("about.certificationsNote")}{" "}
                <a
                  href="https://open.uom.lk/lms/mod/customcert/verify_certificate.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-signal-text hover:underline"
                >
                  {t("about.verifyPortalLink")} ↗
                </a>
              </p>
              <ul className="mt-6 border-y border-rule text-sm">
                {certs.map((cert) => (
                  <li
                    key={cert.key}
                    className="flex flex-col gap-1 border-b border-rule py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="font-medium text-ink">{cert.title}</span>
                    <span
                      translate="no"
                      className="shrink-0 font-mono text-xs text-ink-muted tabular-nums"
                    >
                      {cert.meta}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-ink-muted">{t("about.langValue")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
