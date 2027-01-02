import { ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BackToTop } from "@/components/ui/back-to-top";
import { Button } from "@/components/ui/button";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { ElasticDivider } from "@/components/ui/elastic-divider";
import { JsonLd } from "@/components/ui/json-ld";
import { Magnet } from "@/components/ui/magnet";
import { ParallaxFrame } from "@/components/ui/parallax-frame";
import { ScrambleLabel } from "@/components/ui/scramble-label";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { getSiteUrl, siteConfig } from "@/config/site";
import { AboutTimeline } from "@/features/about/components/about-timeline";
import { CertificatesShowcase } from "@/features/about/components/certificates-showcase";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { toSafeHref } from "@/lib/safe-href";
import {
  buildAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  buildPersonWebsiteJsonLd,
} from "@/lib/seo";

const CERTIFICATE_FILES = {
  c1: "/images/certificates/Professional_Practice_in_Software_Development_E-Certificate.webp",
  c2: "/images/certificates/Server-side_Web_Programming_E-Certificate.webp",
  c3: "/images/certificates/Front-End_Web_Development_E-Certificate.webp",
  c4: "/images/certificates/Python_Programming_E-Certificate.webp",
  c5: "/images/certificates/Python_for_Beginners_E-Certificate.webp",
  c6: "/images/certificates/Web_Design_for_Beginners_E-Certificate.webp",
} as const;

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

  const certs = (["c1", "c2", "c3", "c4", "c5", "c6"] as const).map((key) => ({
    key,
    title: t(`about.certifications.${key}.title`),
    meta: t(`about.certifications.${key}.meta`),
    imagePath: CERTIFICATE_FILES[key],
  }));

  return (
    <>
      {siteUrl !== null ? <JsonLd data={buildPersonWebsiteJsonLd(siteUrl.origin)} /> : null}

      <section className="py-14 sm:py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-16 lg:px-12">
          <aside className="space-y-6 lg:sticky lg:top-24">
            <figure className="surface-elevated overflow-hidden rounded-2xl border border-rule bg-surface p-2">
              <ParallaxFrame shift={3} className="aspect-4/5 rounded-lg bg-canvas-subtle">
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
              </ParallaxFrame>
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
                    <Magnet strength={0.3} maxOffset={4}>
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-signal-text hover:underline"
                      >
                        GitHub ↗
                      </a>
                    </Magnet>
                  ) : null}
                  {linkedinHref !== null ? (
                    <Magnet strength={0.3} maxOffset={4}>
                      <a
                        href={linkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-signal-text hover:underline"
                      >
                        LinkedIn ↗
                      </a>
                    </Magnet>
                  ) : null}
                </dd>
              </div>
            </dl>

            {resumeHref !== null ? (
              <Magnet strength={0.2} maxOffset={6} className="w-full">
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
              </Magnet>
            ) : null}
          </aside>

          <div className="min-w-0 space-y-12">
            <DraftReveal immediate distance={8} className="space-y-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                <ScrambleLabel text={`${t("about.indexNum")} · ${t("about.eyebrow")}`} />
              </p>
              <h1 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.035em] text-balance text-ink">
                {t("about.title")}
              </h1>
              <p className="max-w-[60ch] text-base leading-[1.68] text-pretty text-ink-body sm:text-lg">
                {t("about.thesis")}
              </p>
            </DraftReveal>

            <ElasticDivider />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <DraftReveal distance={12} className="space-y-2.5">
                <TextReveal as="h2" className="text-xl font-medium tracking-tight text-ink">
                  {t("about.story.heading")}
                </TextReveal>
                <p className="text-sm leading-[1.7] text-ink-body">{t("about.story.p1")}</p>
              </DraftReveal>
              <DraftReveal delay={0.08} distance={12} className="space-y-2.5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  <ScrambleLabel text={t("about.story.disciplineLabel")} revealOnScroll />
                </p>
                <p className="text-sm leading-[1.7] text-ink-body">{t("about.story.p2")}</p>
              </DraftReveal>
            </div>

            <AboutTimeline heading={t("about.timelineHeading")} items={timeline} />

            <ElasticDivider />

            <div>
              <TextReveal as="h2" className="text-2xl font-medium tracking-tight text-ink">
                {t("about.principlesHeading")}
              </TextReveal>
              <StaggerReveal
                stagger={0.08}
                distance={14}
                className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2"
              >
                {principles.map((item) => (
                  <article key={item.key} className="border-t border-rule-subtle pt-4">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="mt-2 text-lg font-medium text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-[1.65] text-ink-body">{item.body}</p>
                  </article>
                ))}
              </StaggerReveal>
            </div>

            <ElasticDivider />

            <CertificatesShowcase
              heading={t("about.certificationsHeading")}
              note={t("about.certificationsNote")}
              verifyLabel={t("about.verifyPortalLink")}
              viewLabel={t("about.viewCertificate")}
              closeLabel={t("about.closeCertificate")}
              issuerLabel={t("about.issuerLabel")}
              certificates={certs}
            />
          </div>
        </div>
      </section>

      <section className="surface-dark bg-canvas py-16 text-ink md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:px-12">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                {t("about.remoteHeading")}
              </p>
              <TextReveal
                as="h2"
                className="text-[clamp(1.65rem,2.8vw,2.35rem)] font-medium tracking-[-0.03em] text-ink"
              >
                {t("contact.title")}
              </TextReveal>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet strength={0.2} maxOffset={5}>
                <Button asChild size="md" variant="primary">
                  <Link href="/contact">
                    <span>{t("process.ctaButton")}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </Button>
              </Magnet>
              {resumeHref !== null ? (
                <Button asChild size="md" variant="outline">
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
            </div>
          </div>

          <dl className="border-y border-rule text-xs">
            <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
              <dt className="font-mono text-ink-muted">{t("about.baseLabel")}</dt>
              <dd className="text-right text-ink">{t("about.baseValue")}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
              <dt className="font-mono text-ink-muted">{t("about.tzLabel")}</dt>
              <dd className="text-right text-ink-body">{t("about.tzValue")}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-4">
              <dt className="font-mono text-ink-muted">{t("about.langLabel")}</dt>
              <dd className="text-right text-ink-body">{t("about.langValue")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <BackToTop />
    </>
  );
};

export default AboutPage;
