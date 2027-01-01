import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { siteConfig } from "@/config/site";
import { InquirySheet } from "@/features/landing/components/inquiry-sheet";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildPageOpenGraph, buildPageTwitter } from "@/lib/seo";

interface ContactPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: ContactPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "pages" });
  const title = t("contact.metaTitle");
  const description = t("contact.metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    openGraph: buildPageOpenGraph(locale, "/contact", title, description),
    twitter: buildPageTwitter(locale, title, description),
  };
};

const ContactPage = async ({ params }: ContactPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const tPages = await getTranslations({ locale, namespace: "pages" });
  const tLanding = await getTranslations({ locale, namespace: "landing" });

  return (
    <>
      <section className="pt-14 pb-2 sm:pt-16 md:pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-14 lg:px-12">
          <DraftReveal immediate distance={8} className="min-w-0">
            <SectionIndex
              index={tPages("contact.indexNum")}
              label={tPages("contact.eyebrow")}
              heading={tPages("contact.title")}
              headingLevel="h1"
              subtitle={tPages("contact.subtitle")}
            />
          </DraftReveal>

          <figure className="surface-elevated mx-auto w-full max-w-60 overflow-hidden rounded-2xl border border-rule bg-surface p-2 md:mx-0 md:ml-auto md:max-w-72">
            <div className="aspect-4/3 overflow-hidden rounded-lg bg-canvas-subtle">
              <Image
                src="/images/plates/contact-correspondence-seal.webp"
                alt={tPages("contact.plateAlt")}
                width={1152}
                height={864}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 240px, 288px"
                className="plate-frame h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      <InquirySheet
        hideHeader
        locale={locale}
        email={siteConfig.email}
        labels={{
          index: tLanding("inquiry.index"),
          eyebrow: tLanding("inquiry.eyebrow"),
          title: tLanding("inquiry.title"),
          note: tLanding("inquiry.note"),
          emailLabel: tLanding("inquiry.emailLabel"),
          copyEmail: tLanding("inquiry.copyEmail"),
          emailCopied: tLanding("inquiry.emailCopied"),
          copyFailed: tLanding("inquiry.copyFailed"),
          availabilityLabel: tLanding("inquiry.availabilityLabel"),
          availabilityValue: tLanding("inquiry.availabilityValue"),
          responseLabel: tLanding("inquiry.responseLabel"),
          responseValue: tLanding("inquiry.responseValue"),
          nameLabel: tLanding("inquiry.nameLabel"),
          namePlaceholder: tLanding("inquiry.namePlaceholder"),
          emailFieldLabel: tLanding("inquiry.emailFieldLabel"),
          emailPlaceholder: tLanding("inquiry.emailPlaceholder"),
          messageLabel: tLanding("inquiry.messageLabel"),
          messagePlaceholder: tLanding("inquiry.messagePlaceholder"),
          honeypotLabel: tLanding("inquiry.honeypotLabel"),
          verificationLabel: tLanding("inquiry.verificationLabel"),
          verificationPending: tLanding("inquiry.verificationPending"),
          verificationRequired: tLanding("inquiry.verificationRequired"),
          verificationVerified: tLanding("inquiry.verificationVerified"),
          verificationSolving: tLanding("inquiry.verificationSolving"),
          verificationFailed: tLanding("inquiry.verificationFailed"),
          verificationReady: tLanding("inquiry.verificationReady"),
          verificationRetry: tLanding("inquiry.verificationRetry"),
          submit: tLanding("inquiry.submit"),
          submitting: tLanding("inquiry.submitting"),
          successTitle: tLanding("inquiry.successTitle"),
          successBody: tLanding("inquiry.successBody"),
          errorGeneric: tLanding("inquiry.errorGeneric"),
          errorNetwork: tLanding("inquiry.errorNetwork"),
          privacyPrefix: tLanding("inquiry.privacyPrefix"),
          privacyLink: tLanding("inquiry.privacyLink"),
        }}
      />
    </>
  );
};

export default ContactPage;
