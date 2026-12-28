import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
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
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-16">
          <DraftReveal immediate distance={8} className="min-w-0">
            <SectionIndex
              index={t("process.indexNum")}
              label={t("process.eyebrow")}
              heading={t("process.title")}
              headingLevel="h1"
              subtitle={t("process.subtitle")}
            />
          </DraftReveal>

          <figure className="mx-auto w-full max-w-60 rounded-xs border border-rule bg-surface p-2.5 md:mx-0 md:ml-auto md:max-w-70">
            <div className="aspect-4/3 rounded-xs border border-rule-subtle bg-canvas-subtle p-3">
              <Image
                src="/images/plates/process-drafting-compass.webp"
                alt={t("process.plateAlt")}
                width={480}
                height={360}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 280px"
                className="h-full w-full object-contain"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("process.stagesHeading")}
          </h2>
          <div className="mt-6 overflow-hidden rounded-sm border border-rule bg-surface">
            <div
              aria-hidden="true"
              className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
            >
              <span>{t("process.colStage")}</span>
              <span>{t("process.colDeliverables")}</span>
              <span>{t("process.colClient")}</span>
              <span>{t("process.colEvidence")}</span>
            </div>
            <ul>
              {stages.map((stage) => (
                <li
                  key={stage.key}
                  className="grid grid-cols-1 gap-4 border-b border-rule p-5 text-sm last:border-b-0 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
                >
                  <div>
                    <p className="font-mono text-xs text-ink-muted tabular-nums">{stage.num}</p>
                    <p className="mt-1 font-semibold text-ink">{stage.title}</p>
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
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {t("process.modelsHeading")}
          </h2>
          <p className="mt-2 max-w-[62ch] text-sm text-ink-body">{t("process.modelsSubtitle")}</p>
          <div className="mt-6 grid grid-cols-1 rounded-sm border border-rule bg-surface md:grid-cols-3">
            {models.map((model) => (
              <div
                key={model.key}
                className="border-b border-rule p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-8"
              >
                <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {model.num}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                  {model.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-body">{model.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessFaq heading={t("process.faqHeading")} items={faqItems} />

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col gap-5 rounded-sm border border-rule bg-surface p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-ink">
                {t("process.ctaTitle")}
              </h2>
              <p className="mt-1 text-sm text-ink-body">{t("process.ctaBody")}</p>
            </div>
            <Button asChild size="md" variant="primary" className="shrink-0">
              <Link href="/contact">
                <span>{t("process.ctaButton")}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProcessPage;
