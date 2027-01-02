import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminLeadsTable } from "@/features/admin/components/admin-leads-table";
import { routing } from "@/i18n/routing";

interface AdminLeadsPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export const generateMetadata = async ({ params }: AdminLeadsPageProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "admin" });
  return {
    title: t("leads.metaTitle"),
    robots: { index: false, follow: false },
  };
};

const AdminLeadsPage = async ({ params }: AdminLeadsPageProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "admin" });

  return (
    <AdminLeadsTable
      labels={{
        eyebrow: t("leads.eyebrow"),
        title: t("leads.title"),
        backToConsole: t("leads.backToConsole"),
        searchLabel: t("leads.searchLabel"),
        searchPlaceholder: t("leads.searchPlaceholder"),
        filterAll: t("leads.filterAll"),
        filterUnread: t("leads.filterUnread"),
        filterRead: t("leads.filterRead"),
        showingLabel: t("leads.showingLabel"),
        colStatus: t("leads.colStatus"),
        colDate: t("leads.colDate"),
        colName: t("leads.colName"),
        colEmail: t("leads.colEmail"),
        colLocale: t("leads.colLocale"),
        colAction: t("leads.colAction"),
        statusUnread: t("leads.statusUnread"),
        statusRead: t("leads.statusRead"),
        viewButton: t("leads.viewButton"),
        deleteButton: t("leads.deleteButton"),
        confirmDelete: t("leads.confirmDelete"),
        markRead: t("leads.markRead"),
        markUnread: t("leads.markUnread"),
        deleteConfirm: t("leads.deleteConfirm"),
        emptyTitle: t("leads.emptyTitle"),
        emptyBody: t("leads.emptyBody"),
        unauthenticated: t("leads.unauthenticated"),
        goToSignIn: t("leads.goToSignIn"),
        loadError: t("leads.loadError"),
        loading: t("leads.loading"),
        dialogClose: t("leads.dialogClose"),
        dialogReceived: t("leads.dialogReceived"),
        dialogExpires: t("leads.dialogExpires"),
        dialogLocale: t("leads.dialogLocale"),
        dialogMessage: t("leads.dialogMessage"),
        replyEmail: t("leads.replyEmail"),
        copyEmail: t("leads.copyEmail"),
        emailCopied: t("leads.emailCopied"),
        copyFailed: t("leads.copyFailed"),
        refresh: t("leads.refresh"),
        repliesHeading: t("leads.repliesHeading"),
        repliesCountLabel: t("leads.repliesCountLabel"),
        noRepliesYet: t("leads.noRepliesYet"),
        directionOutbound: t("leads.directionOutbound"),
        directionInbound: t("leads.directionInbound"),
        replyComposerHeading: t("leads.replyComposerHeading"),
        replySubjectLabel: t("leads.replySubjectLabel"),
        defaultReplySubject: t("leads.defaultReplySubject"),
        replyBodyLabel: t("leads.replyBodyLabel"),
        replyBodyPlaceholder: t("leads.replyBodyPlaceholder"),
        replySend: t("leads.replySend"),
        replySending: t("leads.replySending"),
        replySentSuccess: t("leads.replySentSuccess"),
        replySendError: t("leads.replySendError"),
        replyUnavailable: t("leads.replyUnavailable"),
      }}
    />
  );
};

export default AdminLeadsPage;
