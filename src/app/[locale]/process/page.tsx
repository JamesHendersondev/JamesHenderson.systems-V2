import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { ElasticDivider } from "@/components/ui/elastic-divider";
import { Magnet } from "@/components/ui/magnet";
import { ParallaxFrame } from "@/components/ui/parallax-frame";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { ProcessFaq } from "@/features/process/components/process-faq";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface ProcessPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: ProcessPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("process.metaTitle");
  const description = t("process.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/process"),
    openGraph: buildPageOpenGraph(locale, "/process", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const ProcessPage = async ({ params }: ProcessPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages" });

  const stages = (["s1", "s2", "s3", "s4"] as const).map((key) => ({
    key,
    num: t(`process.stages.${key}.num`),
    title: t(`process.stages.${key}.title`),
    deliverables: t(`process.stages.${key}.deliverables`),
    client: t(`process.stages.${key}.client`),
    evidence: t(`process.stages.${key}.evidence`),
  }));

  const models = (["m1", "m2", "m3"] as const).map((key) => ({
    key,
    num: t(`process.models.${key}.num`),
    title: t(`process.models.${key}.title`),
    body: t(`process.models.${key}.body`),
  }));

  const faqItems = (["q1", "q2", "q3", "q4", "q5"] as const).map((id) => ({
    id,
    question: t(`process.faq.${id}.question`),
    answer: t(`process.faq.${id}.answer`),
  }));

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-12">
          <DraftReveal immediate distance={8} className="min-w-0 space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {t("process.indexNum")} · {t("process.eyebrow")}
            </p>
            <h1 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.035em] text-balance text-ink">
              {t("process.title")}
            </h1>
            <p className="max-w-[60ch] text-base leading-[1.62] text-ink-body">
              {t("process.subtitle")}
            </p>
          </DraftReveal>

          <figure className="surface-elevated mx-auto w-full max-w-60 overflow-hidden rounded-2xl border border-rule bg-surface p-2 md:mx-0 md:ml-auto md:max-w-70">
            <ParallaxFrame
              shift={3}
              className="aspect-4/3 rounded-lg bg-[#e9edf2] p-3 dark:bg-[#1a2232]"
            >
              <Image
                src="/images/plates/process-drafting-compass.webp"
                alt={t("process.plateAlt")}
                width={480}
                height={360}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 280px"
                className="plate-frame h-full w-full object-contain"
              />
            </ParallaxFrame>
          </figure>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <TextReveal as="h2" className="text-2xl font-medium tracking-tight text-ink">
            {t("process.stagesHeading")}
          </TextReveal>
          <div className="mt-6 border-y border-rule">
            <div
              aria-hidden="true"
              className="hidden border-b border-rule py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
            >
              <span>{t("process.colStage")}</span>
              <span>{t("process.colDeliverables")}</span>
              <span>{t("process.colClient")}</span>
              <span>{t("process.colEvidence")}</span>
            </div>
            <StaggerReveal as="ul" stagger={0.07} distance={12}>
              {stages.map((stage) => (
                <li
                  key={stage.key}
                  className="grid grid-cols-1 gap-4 border-b border-rule py-6 text-sm md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
                >
                  <div>
                    <p className="font-mono text-xs text-ink-muted tabular-nums">{stage.num}</p>
                    <p className="mt-1 font-medium text-ink">{stage.title}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-muted md:hidden">
                      {t("process.colDeliverables")}
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-body md:mt-0">
                      {stage.deliverables}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-muted md:hidden">
                      {t("process.colClient")}
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{stage.client}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-muted md:hidden">
                      {t("process.colEvidence")}
                    </p>
                    <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{stage.evidence}</p>
                  </div>
                </li>
              ))}
            </StaggerReveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ElasticDivider />
      </div>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <TextReveal as="h2" className="text-2xl font-medium tracking-tight text-ink">
            {t("process.modelsHeading")}
          </TextReveal>
          <p className="mt-2 max-w-[62ch] text-sm text-ink-body">{t("process.modelsSubtitle")}</p>
          <StaggerReveal
            stagger={0.08}
            distance={14}
            className="mt-8 grid grid-cols-1 gap-0 border-t border-rule pt-8 md:grid-cols-3"
          >
            {models.map((model, idx) => (
              <div
                key={model.key}
                className={
                  idx === 0
                    ? "border-b border-rule-subtle py-6 md:border-b-0 md:py-0 md:pr-8 lg:pr-10"
                    : "border-b border-rule-subtle py-6 md:border-b-0 md:border-l md:border-rule md:py-0 md:px-8 lg:px-10"
                }
              >
                <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {model.num}
                </span>
                <h3 className="mt-2.5 text-lg font-medium tracking-tight text-ink">
                  {model.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-body">{model.body}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <ProcessFaq heading={t("process.faqHeading")} items={faqItems} />

      <section className="surface-dark bg-canvas py-16 text-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-ink">
              {t("process.ctaTitle")}
            </h2>
            <p className="mt-1 text-sm text-ink-body">{t("process.ctaBody")}</p>
          </div>
          <Magnet strength={0.2} maxOffset={5}>
            <Button asChild size="md" variant="primary" className="shrink-0">
              <Link href="/contact">
                <span>{t("process.ctaButton")}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </Magnet>
        </div>
      </section>
    </>
  );
};

export default ProcessPage;
