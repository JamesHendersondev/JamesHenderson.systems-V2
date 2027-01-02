import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GooeyPreloader } from "@/components/ui/gooey-preloader";
import { JsonLd } from "@/components/ui/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { ArchitecturePair } from "@/features/landing/components/architecture-pair";
import { BackgroundPreviewSection } from "@/features/landing/components/background-preview-section";
import { CapabilitiesMatrix } from "@/features/landing/components/capabilities-matrix";
import { HeroSection } from "@/features/landing/components/hero-section";
import { InquirySheet } from "@/features/landing/components/inquiry-sheet";
import { ProcessTimeline } from "@/features/landing/components/process-timeline";
import { WorkLedgerSection } from "@/features/landing/components/work-ledger-section";
import { routing } from "@/i18n/routing";
import {
  buildAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  buildPersonWebsiteJsonLd,
} from "@/lib/seo";

interface HomePageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: HomePageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "landing" });
  const title =
    locale === "de"
      ? `James Henderson — ${t("hero.headlineLead")} ${t("hero.headlineAccent")}`
      : siteConfig.title;
  const description = locale === "de" ? t("hero.summary") : siteConfig.description;

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/"),
    openGraph: buildPageOpenGraph(locale, "/", title, description),
    twitter: buildPageTwitter(locale, title, description),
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

      <GooeyPreloader />

      <HeroSection
        labels={{
          availability: t("hero.availability"),
          headlineLead: t("hero.headlineLead"),
          headlineAccent: t("hero.headlineAccent"),
          summary: t("hero.summary"),
          primaryCta: t("hero.primaryCta"),
          secondaryCta: t("hero.secondaryCta"),
          portraitAlt: t("hero.portraitAlt"),
          portraitName: t("hero.portraitName"),
          meta: [
            {
              label: t("hero.meta.locationLabel"),
              value: t("hero.meta.locationValue"),
            },
            {
              label: t("hero.meta.timezoneLabel"),
              value: t("hero.meta.timezoneValue"),
            },
            {
              label: t("hero.meta.rolesLabel"),
              value: t("hero.meta.rolesValue"),
            },
            {
              label: t("hero.meta.stackLabel"),
              value: t("hero.meta.stackValue"),
            },
          ],
        }}
      />

      <WorkLedgerSection
        labels={{
          index: t("work.index"),
          eyebrow: t("work.eyebrow"),
          title: t("work.title"),
          viewAll: t("work.viewAll"),
          flagshipBadge: t("work.flagshipBadge"),
          openRowAriaPrefix: t("work.openRowAriaPrefix"),
          descriptions: {
            "axiom-auth": t("work.descriptions.axiomAuth"),
            "sonderix-core": t("work.descriptions.sonderixCore"),
            "ai-commit": t("work.descriptions.aiCommit"),
            "james-systems": t("work.descriptions.jamesSystems"),
            "james-systems-v2": t("work.descriptions.jamesSystemsV2"),
          },
          keyFixes: {
            "axiom-auth": t("work.keyFixes.axiomAuth"),
            "sonderix-core": t("work.keyFixes.sonderixCore"),
            "ai-commit": t("work.keyFixes.aiCommit"),
            "james-systems": t("work.keyFixes.jamesSystems"),
            "james-systems-v2": t("work.keyFixes.jamesSystemsV2"),
          },
        }}
      />

      <ArchitecturePair
        labels={{
          index: t("architecture.index"),
          eyebrow: t("architecture.eyebrow"),
          titleLead: t("architecture.titleLead"),
          titleAccent: t("architecture.titleAccent"),
          subtitle: t("architecture.subtitle"),
          fig01Label: t("architecture.fig01Label"),
          fig01SvgTitle: t("architecture.fig01SvgTitle"),
          fig01SvgDesc: t("architecture.fig01SvgDesc"),
          fig01Title: t("architecture.fig01Title"),
          fig01Body: t("architecture.fig01Body"),
          fig01Rule: t("architecture.fig01Rule"),
          fig01Link: t("architecture.fig01Link"),
          fig02Label: t("architecture.fig02Label"),
          fig02SvgTitle: t("architecture.fig02SvgTitle"),
          fig02SvgDesc: t("architecture.fig02SvgDesc"),
          fig02Title: t("architecture.fig02Title"),
          fig02Body: t("architecture.fig02Body"),
          fig02Rule: t("architecture.fig02Rule"),
          fig02Link: t("architecture.fig02Link"),
        }}
      />

      <ProcessTimeline
        labels={{
          index: t("process.index"),
          eyebrow: t("process.eyebrow"),
          title: t("process.title"),
          subtitle: t("process.subtitle"),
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

      <BackgroundPreviewSection
        labels={{
          index: t("background.index"),
          eyebrow: t("background.eyebrow"),
          title: t("background.title"),
          subtitle: t("background.subtitle"),
          readAbout: t("background.readAbout"),
          entries: [
            {
              period: t("background.entries.e1.period"),
              tag: t("background.entries.e1.tag"),
              title: t("background.entries.e1.title"),
              summary: t("background.entries.e1.summary"),
            },
            {
              period: t("background.entries.e2.period"),
              tag: t("background.entries.e2.tag"),
              title: t("background.entries.e2.title"),
              summary: t("background.entries.e2.summary"),
            },
            {
              period: t("background.entries.e3.period"),
              tag: t("background.entries.e3.tag"),
              title: t("background.entries.e3.title"),
              summary: t("background.entries.e3.summary"),
            },
            {
              period: t("background.entries.e4.period"),
              tag: t("background.entries.e4.tag"),
              title: t("background.entries.e4.title"),
              summary: t("background.entries.e4.summary"),
            },
          ],
        }}
      />

      <InquirySheet
        darkBand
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
          verificationVerified: t("inquiry.verificationVerified"),
          verificationSolving: t("inquiry.verificationSolving"),
          verificationFailed: t("inquiry.verificationFailed"),
          verificationReady: t("inquiry.verificationReady"),
          verificationRetry: t("inquiry.verificationRetry"),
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
