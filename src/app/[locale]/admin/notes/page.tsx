import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminNotesManager } from "@/features/admin/components/admin-notes-manager";
import { routing } from "@/i18n/routing";

interface AdminNotesPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AdminNotesPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "admin" });
  return {
    title: t("notesManager.metaTitle"),
    robots: { index: false, follow: false },
  };
};

const AdminNotesPage = async ({ params }: AdminNotesPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admin" });

  return (
    <AdminNotesManager
      labels={{
        eyebrow: t("notesManager.eyebrow"),
        title: t("notesManager.title"),
        backToConsole: t("notesManager.backToConsole"),
        newNote: t("notesManager.newNote"),
        editNote: t("notesManager.editNote"),
        searchPlaceholder: t("notesManager.searchPlaceholder"),
        colDate: t("notesManager.colDate"),
        colSlug: t("notesManager.colSlug"),
        colTitle: t("notesManager.colTitle"),
        colTopic: t("notesManager.colTopic"),
        colActions: t("notesManager.colActions"),
        emptyTitle: t("notesManager.emptyTitle"),
        emptyBody: t("notesManager.emptyBody"),
        deleteConfirm: t("notesManager.deleteConfirm"),
        save: t("notesManager.save"),
        saving: t("notesManager.saving"),
        cancel: t("notesManager.cancel"),
        formSlug: t("notesManager.formSlug"),
        formTopic: t("notesManager.formTopic"),
        formPublishedAt: t("notesManager.formPublishedAt"),
        formReadTime: t("notesManager.formReadTime"),
        formTitleEn: t("notesManager.formTitleEn"),
        formTitleDe: t("notesManager.formTitleDe"),
        formSummaryEn: t("notesManager.formSummaryEn"),
        formSummaryDe: t("notesManager.formSummaryDe"),
        formP1En: t("notesManager.formP1En"),
        formP1De: t("notesManager.formP1De"),
        formP2En: t("notesManager.formP2En"),
        formP2De: t("notesManager.formP2De"),
        formSidenoteEn: t("notesManager.formSidenoteEn"),
        formSidenoteDe: t("notesManager.formSidenoteDe"),
        formCodeFilename: t("notesManager.formCodeFilename"),
        formCodeLang: t("notesManager.formCodeLang"),
        formCodeSnippet: t("notesManager.formCodeSnippet"),
        loading: t("notesManager.loading"),
        unauthenticated: t("notesManager.unauthenticated"),
        loadError: t("notesManager.loadError"),
        connectError: t("notesManager.connectError"),
        deleteError: t("notesManager.deleteError"),
        saveError: t("notesManager.saveError"),
        networkError: t("notesManager.networkError"),
        editActionLabel: t("notesManager.editActionLabel"),
        deleteActionLabel: t("notesManager.deleteActionLabel"),
        refreshLabel: t("notesManager.refreshLabel"),
      }}
    />
  );
};

export default AdminNotesPage;
