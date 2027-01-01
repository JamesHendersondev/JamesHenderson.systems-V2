import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/ui/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { AboutSummaryStrip } from "@/features/landing/components/about-summary-strip";
import { ArchitecturePair } from "@/features/landing/components/architecture-pair";
import { BackgroundPreviewSection } from "@/features/landing/components/background-preview-section";
import { CapabilitiesMatrix } from "@/features/landing/components/capabilities-matrix";
import { CareerSnapshotSection } from "@/features/landing/components/career-snapshot-section";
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
  const title = locale === "de" ? `James Henderson — ${t("hero.headline")}` : siteConfig.title;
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

      <HeroSection
        labels={{
          eyebrow: t("hero.eyebrow"),
          headline: t("hero.headline"),
          summary: t("hero.summary"),
          primaryCta: t("hero.primaryCta"),
          secondaryCta: t("hero.secondaryCta"),
          contactCta: t("hero.contactCta"),
          portraitAlt: t("hero.portraitAlt"),
          portraitName: t("hero.portraitName"),
          portraitLocation: t("hero.portraitLocation"),
          availability: t("hero.availability"),
          scrollHint: t("hero.scrollHint"),
        }}
      />

      <CareerSnapshotSection
        heading={t("snapshot.heading")}
        items={[
          {
            label: t("snapshot.locationLabel"),
            value: t("snapshot.locationValue"),
          },
          {
            label: t("snapshot.timezoneLabel"),
            value: t("snapshot.timezoneValue"),
          },
          { label: t("snapshot.rolesLabel"), value: t("snapshot.rolesValue") },
          {
            label: t("snapshot.availabilityLabel"),
            value: t("snapshot.availabilityValue"),
          },
          { label: t("snapshot.stackLabel"), value: t("snapshot.stackValue") },
        ]}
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
          title: t("architecture.title"),
          subtitle: t("architecture.subtitle"),
          fig01Label: t("architecture.fig01Label"),
          fig01SvgTitle: t("architecture.fig01SvgTitle"),
          fig01SvgDesc: t("architecture.fig01SvgDesc"),
          fig01Title: t("architecture.fig01Title"),
          fig01Body: t("architecture.fig01Body"),
          fig01Link: t("architecture.fig01Link"),
          fig02Label: t("architecture.fig02Label"),
          fig02SvgTitle: t("architecture.fig02SvgTitle"),
          fig02SvgDesc: t("architecture.fig02SvgDesc"),
          fig02Title: t("architecture.fig02Title"),
          fig02Body: t("architecture.fig02Body"),
          fig02Link: t("architecture.fig02Link"),
        }}
      />

      <BackgroundPreviewSection
        labels={{
          index: t("background.index"),
          eyebrow: t("background.eyebrow"),
          title: t("background.title"),
          subtitle: t("background.subtitle"),
          experienceLabel: t("background.experienceLabel"),
          educationLabel: t("background.educationLabel"),
          readAbout: t("background.readAbout"),
          experience: [
            {
              period: t("background.experience.e1.period"),
              title: t("background.experience.e1.title"),
              kind: t("background.experience.e1.kind"),
              summary: t("background.experience.e1.summary"),
            },
            {
              period: t("background.experience.e2.period"),
              title: t("background.experience.e2.title"),
              kind: t("background.experience.e2.kind"),
              summary: t("background.experience.e2.summary"),
            },
            {
              period: t("background.experience.e3.period"),
              title: t("background.experience.e3.title"),
              kind: t("background.experience.e3.kind"),
              summary: t("background.experience.e3.summary"),
            },
          ],
          education: [
            {
              period: t("background.education.ed1.period"),
              title: t("background.education.ed1.title"),
              kind: t("background.education.ed1.kind"),
              summary: t("background.education.ed1.summary"),
            },
            {
              period: t("background.education.ed2.period"),
              title: t("background.education.ed2.title"),
              kind: t("background.education.ed2.kind"),
              summary: t("background.education.ed2.summary"),
            },
          ],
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
