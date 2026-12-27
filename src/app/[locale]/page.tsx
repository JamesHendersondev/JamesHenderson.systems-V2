import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/ui/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { AboutSummaryStrip } from "@/features/landing/components/about-summary-strip";
import { ArchitecturePair } from "@/features/landing/components/architecture-pair";
import { CapabilitiesMatrix } from "@/features/landing/components/capabilities-matrix";
import { HeroSection } from "@/features/landing/components/hero-section";
import { InquirySheet } from "@/features/landing/components/inquiry-sheet";
import { ProcessTimeline } from "@/features/landing/components/process-timeline";
import { WorkLedgerSection } from "@/features/landing/components/work-ledger-section";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPersonWebsiteJsonLd } from "@/lib/seo";

export const instant = false;

interface HomePageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: HomePageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "landing" });
  const title = locale === "de" ? `James Henderson — ${t("hero.headline")}` : siteConfig.title;
  const description = locale === "de" ? t("hero.summary") : siteConfig.description;

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/"),
    openGraph: buildPageOpenGraph(locale, "/", title, description),
  };
};

const HomePage = async ({ params }: HomePageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "landing" });
  const siteUrl = getSiteUrl();

  return (
    <>
      {siteUrl !== null ? <JsonLd data={buildPersonWebsiteJsonLd(siteUrl.origin)} /> : null}

      <HeroSection
        labels={{
          eyebrow: t("hero.eyebrow"),
          headline: t("hero.headline"),
          summary: t("hero.summary"),
          primaryCta: t("hero.primaryCta"),
          secondaryCta: t("hero.secondaryCta"),
          portraitAlt: t("hero.portraitAlt"),
          portraitName: t("hero.portraitName"),
          portraitLocation: t("hero.portraitLocation"),
          availability: t("hero.availability"),
          scrollHint: t("hero.scrollHint"),
        }}
      />

      <WorkLedgerSection
        githubUrl={siteConfig.links.github}
        labels={{
          index: t("work.index"),
          eyebrow: t("work.eyebrow"),
          title: t("work.title"),
          viewAll: t("work.viewAll"),
          colNumber: t("work.colNumber"),
          colProject: t("work.colProject"),
          colStack: t("work.colStack"),
          colTests: t("work.colTests"),
          colOpen: t("work.colOpen"),
          openRowAriaPrefix: t("work.openRowAriaPrefix"),
          footerNote: t("work.footerNote"),
          githubLabel: t("work.githubLabel"),
        }}
      />

      <ArchitecturePair
        labels={{
          index: t("architecture.index"),
          eyebrow: t("architecture.eyebrow"),
          title: t("architecture.title"),
          subtitle: t("architecture.subtitle"),
          fig02Label: t("architecture.fig02Label"),
          fig02SvgTitle: t("architecture.fig02SvgTitle"),
          fig02SvgDesc: t("architecture.fig02SvgDesc"),
          fig02Title: t("architecture.fig02Title"),
          fig02Body: t("architecture.fig02Body"),
          fig02Link: t("architecture.fig02Link"),
          fig03Label: t("architecture.fig03Label"),
          fig03SvgTitle: t("architecture.fig03SvgTitle"),
          fig03SvgDesc: t("architecture.fig03SvgDesc"),
          fig03Title: t("architecture.fig03Title"),
          fig03Body: t("architecture.fig03Body"),
          fig03Link: t("architecture.fig03Link"),
        }}
      />

      <ProcessTimeline
        labels={{
          index: t("process.index"),
          eyebrow: t("process.eyebrow"),
          title: t("process.title"),
          subtitle: t("process.subtitle"),
          footerNote: t("process.footerNote"),
          cta: t("process.cta"),
          steps: [
            {
              num: t("process.steps.s01.num"),
              title: t("process.steps.s01.title"),
              desc: t("process.steps.s01.desc"),
              active: true,
            },
            {
              num: t("process.steps.s02.num"),
              title: t("process.steps.s02.title"),
              desc: t("process.steps.s02.desc"),
              active: false,
            },
            {
              num: t("process.steps.s03.num"),
              title: t("process.steps.s03.title"),
              desc: t("process.steps.s03.desc"),
              active: false,
            },
            {
              num: t("process.steps.s04.num"),
              title: t("process.steps.s04.title"),
              desc: t("process.steps.s04.desc"),
              active: false,
            },
          ],
        }}
      />

      <CapabilitiesMatrix
        labels={{
          index: t("capabilities.index"),
          eyebrow: t("capabilities.eyebrow"),
          title: t("capabilities.title"),
          caption: t("capabilities.caption"),
          columns: [
            {
              num: t("capabilities.columns.c01.num"),
              title: t("capabilities.columns.c01.title"),
              body: t("capabilities.columns.c01.body"),
              stack: t("capabilities.columns.c01.stack"),
            },
            {
              num: t("capabilities.columns.c02.num"),
              title: t("capabilities.columns.c02.title"),
              body: t("capabilities.columns.c02.body"),
              stack: t("capabilities.columns.c02.stack"),
            },
            {
              num: t("capabilities.columns.c03.num"),
              title: t("capabilities.columns.c03.title"),
              body: t("capabilities.columns.c03.body"),
              stack: t("capabilities.columns.c03.stack"),
            },
          ],
        }}
      />

      <AboutSummaryStrip
        resumePdfPath={siteConfig.links.resumePdf}
        labels={{
          index: t("aboutStrip.index"),
          eyebrow: t("aboutStrip.eyebrow"),
          title: t("aboutStrip.title"),
          copy: t("aboutStrip.copy"),
          baseLabel: t("aboutStrip.baseLabel"),
          baseValue: t("aboutStrip.baseValue"),
          timezoneLabel: t("aboutStrip.timezoneLabel"),
          timezoneValue: t("aboutStrip.timezoneValue"),
          workLabel: t("aboutStrip.workLabel"),
          workValue: t("aboutStrip.workValue"),
          readBio: t("aboutStrip.readBio"),
          resumeCta: t("aboutStrip.resumeCta"),
        }}
      />

      <InquirySheet
        locale={locale}
        email={siteConfig.email}
        labels={{
          index: t("inquiry.index"),
          eyebrow: t("inquiry.eyebrow"),
          title: t("inquiry.title"),
          note: t("inquiry.note"),
          emailLabel: t("inquiry.emailLabel"),
          copyEmail: t("inquiry.copyEmail"),
          emailCopied: t("inquiry.emailCopied"),
          copyFailed: t("inquiry.copyFailed"),
          availabilityLabel: t("inquiry.availabilityLabel"),
          availabilityValue: t("inquiry.availabilityValue"),
          responseLabel: t("inquiry.responseLabel"),
          responseValue: t("inquiry.responseValue"),
          nameLabel: t("inquiry.nameLabel"),
          namePlaceholder: t("inquiry.namePlaceholder"),
          emailFieldLabel: t("inquiry.emailFieldLabel"),
          emailPlaceholder: t("inquiry.emailPlaceholder"),
          messageLabel: t("inquiry.messageLabel"),
          messagePlaceholder: t("inquiry.messagePlaceholder"),
          honeypotLabel: t("inquiry.honeypotLabel"),
          verificationLabel: t("inquiry.verificationLabel"),
          verificationPending: t("inquiry.verificationPending"),
          verificationRequired: t("inquiry.verificationRequired"),
          submit: t("inquiry.submit"),
          submitting: t("inquiry.submitting"),
          successTitle: t("inquiry.successTitle"),
          successBody: t("inquiry.successBody"),
          errorGeneric: t("inquiry.errorGeneric"),
          errorNetwork: t("inquiry.errorNetwork"),
          privacyPrefix: t("inquiry.privacyPrefix"),
          privacyLink: t("inquiry.privacyLink"),
        }}
      />
    </>
  );
};

export default HomePage;
