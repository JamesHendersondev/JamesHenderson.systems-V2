import { Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionIndex } from "@/components/ui/section-index";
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

  const certs = (["c1", "c2", "c3", "c4", "c5"] as const).map((key) => ({
    key,
    title: t(`about.certifications.${key}.title`),
    meta: t(`about.certifications.${key}.meta`),
  }));

  return (
    <>
      {siteUrl !== null ? <JsonLd data={buildPersonWebsiteJsonLd(siteUrl.origin)} /> : null}

      <section className="pt-14 pb-16 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:px-16">
          <DraftReveal immediate distance={8} className="space-y-6">
            <SectionIndex
              index={t("about.indexNum")}
              label={t("about.eyebrow")}
              heading={t("about.title")}
              headingLevel="h1"
            />
            <p className="max-w-[60ch] text-base leading-[1.68] text-pretty text-ink-body">
              {t("about.thesis")}
            </p>
            {resumeHref !== null ? (
              <Button asChild size="md" variant="primary">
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
          </DraftReveal>

          <figure className="mx-auto w-full max-w-85 rounded-xs border border-rule bg-surface p-2.5 lg:mx-0 lg:ml-auto">
            <div className="aspect-4/5 overflow-hidden rounded-xs border border-rule-subtle bg-canvas-subtle">
              <Image
                src="/images/james.webp"
                alt={t("about.portraitAlt")}
                width={680}
                height={850}
                preload
                fetchPriority="high"
                sizes="340px"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 font-mono text-xs text-ink-muted">
              <span aria-hidden="true" className="inline-block h-0.5 w-4 bg-signal" />
              <span>{t("about.portraitCaption")}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 rounded-sm border border-rule bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-2.5">
              <h2 className="text-xl font-semibold tracking-tight text-ink">
                {t("about.story.heading")}
              </h2>
              <p className="text-sm leading-[1.68] text-pretty text-ink-body">
                {t("about.story.p1")}
              </p>
            </div>
            <div className="space-y-2.5 border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                {t("about.story.disciplineLabel")}
              </p>
              <p className="text-sm leading-[1.68] text-pretty text-ink-body">
                {t("about.story.p2")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("about.timelineHeading")}
          </h2>
          <ol className="mt-8 space-y-8 border-l-[1.5px] border-rule pl-6">
            {timeline.map((item) => (
              <li key={item.key} className="relative space-y-1.5">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-7.75 h-2.5 w-2.5 rounded-xs border border-signal bg-surface"
                />
                <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {item.period}
                </p>
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="max-w-[65ch] text-sm leading-[1.68] text-ink-body">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("about.principlesHeading")}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {principles.map((item) => (
              <article
                key={item.key}
                className="rounded-sm border border-rule bg-surface p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-ink-muted tabular-nums">{item.num}</span>
                <h3 className="mt-2.5 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-body">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-16">
          <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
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
            <ul className="mt-5 border-y border-rule text-sm">
              {certs.map((cert) => (
                <li
                  key={cert.key}
                  className="flex flex-col gap-1 border-b border-rule py-3.5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span className="font-medium text-ink">{cert.title}</span>
                  <span className="shrink-0 font-mono text-xs text-ink-muted tabular-nums">
                    {cert.meta}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              {t("about.remoteHeading")}
            </h2>
            <dl className="mt-5 border-y border-rule font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-ink-muted">{t("about.baseLabel")}</dt>
                <dd className="text-right text-ink">{t("about.baseValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-ink-muted">{t("about.tzLabel")}</dt>
                <dd className="text-right text-ink tabular-nums">{t("about.tzValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                <dt className="text-ink-muted">{t("about.langLabel")}</dt>
                <dd className="text-right text-ink">{t("about.langValue")}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-ink-muted">{t("about.linksLabel")}</dt>
                <dd className="flex items-center gap-4 text-right">
                  {githubHref !== null ? (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal-text hover:underline"
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                  {linkedinHref !== null ? (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-signal-text hover:underline"
                    >
                      LinkedIn ↗
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
