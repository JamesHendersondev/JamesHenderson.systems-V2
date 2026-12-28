import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminConsole } from "@/features/admin/components/admin-console";
import { routing } from "@/i18n/routing";

interface AdminPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AdminPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "admin" });
  return {
    title: t("console.metaTitle"),
    robots: { index: false, follow: false },
  };
};

const AdminPage = async ({ params }: AdminPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admin" });

  return (
    <AdminConsole
      labels={{
        eyebrow: t("console.eyebrow"),
        title: t("console.title"),
        signInHint: t("console.signInHint"),
        passkeyLabel: t("console.passkeyLabel"),
        passkeyPlaceholder: t("console.passkeyPlaceholder"),
        showPasskey: t("console.showPasskey"),
        hidePasskey: t("console.hidePasskey"),
        signIn: t("console.signIn"),
        signingIn: t("console.signingIn"),
        signOut: t("console.signOut"),
        refresh: t("console.refresh"),
        invalidCredentials: t("console.invalidCredentials"),
        rateLimited: t("console.rateLimited"),
        serverError: t("console.serverError"),
        checkingSession: t("console.checkingSession"),
        authMethodLabel: t("console.authMethodLabel"),
        authMethodValue: t("console.authMethodValue"),
        cookieLabel: t("console.cookieLabel"),
        cookieValue: t("console.cookieValue"),
        rateLimitLabel: t("console.rateLimitLabel"),
        rateLimitValue: t("console.rateLimitValue"),
        statsInquiries: t("console.statsInquiries"),
        statsLatency: t("console.statsLatency"),
        statsNotes: t("console.statsNotes"),
        leadsLink: t("console.leadsLink"),
        notesLink: t("console.notesLink"),
        sessionExpires: t("console.sessionExpires"),
        statsLoadError: t("console.statsLoadError"),
        leadsDesc: t("console.leadsDesc"),
        notesDesc: t("console.notesDesc"),
      }}
    />
  );
};

export default AdminPage;
