"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import {
  AdminLeadsResponseSchema,
  type ContactLeadDto,
  CreateLeadReplyResponseSchema,
} from "@/server/contracts";

export interface AdminLeadsLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly backToConsole: string;
  readonly searchLabel: string;
  readonly searchPlaceholder: string;
  readonly filterAll: string;
  readonly filterUnread: string;
  readonly filterRead: string;
  readonly showingLabel: string;
  readonly colStatus: string;
  readonly colDate: string;
  readonly colName: string;
  readonly colEmail: string;
  readonly colLocale: string;
  readonly colAction: string;
  readonly statusUnread: string;
  readonly statusRead: string;
  readonly viewButton: string;
  readonly deleteButton: string;
  readonly confirmDelete: string;
  readonly markRead: string;
  readonly markUnread: string;
  readonly deleteConfirm: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly unauthenticated: string;
  readonly goToSignIn: string;
  readonly loadError: string;
  readonly loading: string;
  readonly dialogClose: string;
  readonly dialogReceived: string;
  readonly dialogExpires: string;
  readonly dialogLocale: string;
  readonly dialogMessage: string;
  readonly replyEmail: string;
  readonly copyEmail: string;
  readonly emailCopied: string;
  readonly copyFailed: string;
  readonly refresh: string;
  readonly repliesHeading: string;
  readonly repliesCountLabel: string;
  readonly noRepliesYet: string;
  readonly directionOutbound: string;
  readonly directionInbound: string;
  readonly replyComposerHeading: string;
  readonly replySubjectLabel: string;
  readonly defaultReplySubject: string;
  readonly replyBodyLabel: string;
  readonly replyBodyPlaceholder: string;
  readonly replySend: string;
  readonly replySending: string;
  readonly replySentSuccess: string;
  readonly replySendError: string;
  readonly replyUnavailable: string;
}

interface AdminLeadsTableProps {
  readonly labels: AdminLeadsLabels;
}

type LoadState = "loading" | "unauthenticated" | "error" | "ready";
type FilterMode = "all" | "unread" | "read";

const formatTimestamp = (iso: string): string => iso.slice(0, 16).replace("T", " ");

const AdminLeadsTable = ({ labels }: AdminLeadsTableProps) => {
  const replyFormRef = useRef<HTMLFormElement | null>(null);
  const clientRequestIdRef = useRef<string>("");

  const [state, setState] = useState<LoadState>("loading");
  const [leads, setLeads] = useState<readonly ContactLeadDto[]>([]);
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [selectedLead, setSelectedLead] = useState<ContactLeadDto | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  const [replySubject, setReplySubject] = useState(labels.defaultReplySubject);
  const [replyBody, setReplyBody] = useState("");
  const [replySending, setReplySending] = useState(false);
  const [replyError, setReplyError] = useState("");
  const [replyNotice, setReplyNotice] = useState("");

  const resetReplyComposer = useCallback(() => {
    clientRequestIdRef.current = crypto.randomUUID();
    setReplySubject(labels.defaultReplySubject);
    setReplyBody("");
    setReplyError("");
    setReplyNotice("");
  }, [labels.defaultReplySubject]);

  const fetchLeads = useCallback(async () => {
    setState("loading");
    setActionError("");
    try {
      const response = await fetch("/api/admin/leads", {
        method: "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (response.status === 401) {
        setState("unauthenticated");
        return;
      }
      if (!response.ok) {
        setState("error");
        return;
      }
      const parsed = AdminLeadsResponseSchema.safeParse(await response.json());
      if (!parsed.success) {
        setState("error");
        return;
      }
      setLeads(parsed.data.leads);
      setSelectedLead((curr) =>
        curr !== null ? (parsed.data.leads.find((item) => item.id === curr.id) ?? null) : null,
      );
      setState("ready");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  const toggleLeadRead = async (id: string, currentlyRead: boolean) => {
    const nextRead = !currentlyRead;
    setActionError("");
    try {
      const res = await fetch(`/api/admin/leads?id=${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ read: nextRead }),
        signal: AbortSignal.timeout(8_000),
      });
      if (!res.ok) {
        setActionError(labels.loadError);
        return;
      }
      const nextReadAt = nextRead ? new Date().toISOString() : null;
      setLeads((prev) =>
        prev.map((item) => (item.id === id ? { ...item, readAt: nextReadAt } : item)),
      );
      if (selectedLead?.id === id) {
        setSelectedLead((curr) => (curr ? { ...curr, readAt: nextReadAt } : null));
      }
    } catch {
      setActionError(labels.loadError);
    }
  };

  const deleteLead = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    setConfirmDeleteId(null);
    setActionError("");
    try {
      const res = await fetch(`/api/admin/leads?id=${id}`, {
        method: "DELETE",
        signal: AbortSignal.timeout(8_000),
      });
      if (!res.ok) {
        setActionError(labels.loadError);
        return;
      }
      setLeads((prev) => prev.filter((item) => item.id !== id));
      if (selectedLead?.id === id) {
        setSelectedLead(null);
      }
    } catch {
      setActionError(labels.loadError);
    }
  };

  const handleInspect = (lead: ContactLeadDto) => {
    setConfirmDeleteId(null);
    setSelectedLead(lead);
    resetReplyComposer();
    if (!lead.readAt) {
      void toggleLeadRead(lead.id, false);
    }
  };

  const handleSendReply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedLead === null || replySending) {
      return;
    }
    setReplyError("");
    setReplyNotice("");

    const trimmedSubject = replySubject.trim();
    const trimmedBody = replyBody.trim();
    if (trimmedSubject.length < 2 || trimmedBody.length < 5) {
      setReplyError(labels.replySendError);
      return;
    }

    if (clientRequestIdRef.current === "") {
      clientRequestIdRef.current = crypto.randomUUID();
    }

    setReplySending(true);
    try {
      const res = await fetch("/api/admin/leads/reply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          inquiryId: selectedLead.id,
          subject: trimmedSubject,
          body: trimmedBody,
          clientRequestId: clientRequestIdRef.current,
        }),
        signal: AbortSignal.timeout(15_000),
      });

      if (res.status === 401) {
        setSelectedLead(null);
        setState("unauthenticated");
        return;
      }

      if (res.status === 503) {
        setReplyError(labels.replyUnavailable);
        return;
      }

      if (!res.ok) {
        const problem = (await res.json().catch(() => null)) as {
          readonly detail?: unknown;
        } | null;
        setReplyError(
          typeof problem?.detail === "string" && problem.detail.trim() !== ""
            ? problem.detail
            : labels.replySendError,
        );
        return;
      }

      const parsed = CreateLeadReplyResponseSchema.safeParse(await res.json());
      if (!parsed.success) {
        setReplyError(labels.replySendError);
        return;
      }

      const savedReply = parsed.data.reply;
      const appendUniqueReply = (item: ContactLeadDto): ContactLeadDto => {
        if (item.replies.some((existing) => existing.id === savedReply.id)) {
          return item;
        }
        const nextReplies = [...item.replies, savedReply];
        return {
          ...item,
          replies: nextReplies,
          replyCount: nextReplies.length,
        };
      };

      setLeads((prev) =>
        prev.map((item) => (item.id === selectedLead.id ? appendUniqueReply(item) : item)),
      );
      setSelectedLead((curr) => (curr?.id === selectedLead.id ? appendUniqueReply(curr) : curr));

      clientRequestIdRef.current = crypto.randomUUID();
      setReplyBody("");
      setReplyNotice(labels.replySentSuccess);
    } catch {
      setReplyError(labels.replySendError);
    } finally {
      setReplySending(false);
    }
  };

  const handleReplyTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (!replySending) {
        replyFormRef.current?.requestSubmit();
      }
    }
  };

  const needle = search.trim().toLowerCase();
  const filteredLeads = leads
    .filter((lead) => {
      if (filterMode === "unread") return lead.readAt === null;
      if (filterMode === "read") return lead.readAt !== null;
      return true;
    })
    .filter(
      (lead) =>
        needle === "" ||
        lead.name.toLowerCase().includes(needle) ||
        lead.email.toLowerCase().includes(needle) ||
        lead.message.toLowerCase().includes(needle),
    );

  const unreadCount = leads.filter((l) => l.readAt === null).length;

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors duration-150 ease-out hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{labels.backToConsole}</span>
          </Link>
          {state === "ready" && (
            <Button type="button" size="sm" variant="outline" onClick={() => void fetchLeads()}>
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{labels.refresh}</span>
            </Button>
          )}
        </div>

        <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />

        {state === "loading" && (
          <output className="block rounded-sm border border-rule bg-surface p-6 font-mono text-xs text-ink-muted">
            {labels.loading}
          </output>
        )}

        {state === "unauthenticated" && (
          <div className="flex flex-col items-start gap-4 rounded-sm border border-rule bg-surface p-8">
            <p className="text-sm text-ink-body">{labels.unauthenticated}</p>
            <Button asChild size="sm" variant="primary">
              <Link href="/admin">{labels.goToSignIn}</Link>
            </Button>
          </div>
        )}

        {(state === "error" || actionError !== "") && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-4 text-sm text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{actionError !== "" ? actionError : labels.loadError}</span>
          </div>
        )}

        {state === "ready" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-md">
                <label htmlFor="admin-leads-search" className="sr-only">
                  {labels.searchLabel}
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                />
                <Input
                  id="admin-leads-search"
                  type="search"
                  value={search}
                  placeholder={labels.searchPlaceholder}
                  onChange={(event) => setSearch(event.target.value)}
                  className="pr-9 pl-9"
                />
                {search !== "" && (
                  <button
                    type="button"
                    aria-label={labels.searchLabel}
                    onClick={() => setSearch("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-0.5 text-ink-muted hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 rounded-sm border border-rule bg-surface p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className={`rounded-xs px-2.5 py-1 font-mono transition-colors ${filterMode === "all" ? "bg-ink font-semibold text-canvas" : "text-ink-muted hover:text-ink"}`}
                >
                  {labels.filterAll} ({leads.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("unread")}
                  className={`flex items-center gap-1.5 rounded-xs px-2.5 py-1 font-mono transition-colors ${filterMode === "unread" ? "bg-signal font-semibold text-canvas" : "text-ink-muted hover:text-ink"}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${filterMode === "unread" ? "bg-canvas" : "bg-signal"}`}
                  />
                  <span>
                    {labels.filterUnread} ({unreadCount})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("read")}
                  className={`rounded-xs px-2.5 py-1 font-mono transition-colors ${filterMode === "read" ? "bg-ink font-semibold text-canvas" : "text-ink-muted hover:text-ink"}`}
                >
                  {labels.filterRead}
                </button>
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="rounded-sm border border-rule bg-surface p-10 text-center">
                <p className="text-base font-semibold text-ink">{labels.emptyTitle}</p>
                <p className="mt-1 text-sm text-ink-body">{labels.emptyBody}</p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-sm border border-rule bg-surface">
                <div
                  aria-hidden="true"
                  className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium text-ink-muted md:grid md:grid-cols-[28px_110px_minmax(0,1fr)_minmax(0,1.2fr)_64px_190px] md:gap-4"
                >
                  <span />
                  <span>{labels.colDate}</span>
                  <span>{labels.colName}</span>
                  <span>{labels.colEmail}</span>
                  <span>{labels.colLocale}</span>
                  <span className="text-right">{labels.colAction}</span>
                </div>
                <ul>
                  {filteredLeads.map((lead) => {
                    const isUnread = lead.readAt === null;
                    const isConfirming = confirmDeleteId === lead.id;
                    return (
                      <li
                        key={lead.id}
                        className={`grid grid-cols-1 gap-2 border-b border-rule p-5 text-sm transition-colors md:grid-cols-[28px_110px_minmax(0,1fr)_minmax(0,1.2fr)_64px_190px] md:items-center md:gap-4 ${isUnread ? "bg-signal-tint/20 font-medium" : ""}`}
                      >
                        <div className="flex items-center">
                          {isUnread ? (
                            <span
                              title={labels.statusUnread}
                              className="inline-block h-2.5 w-2.5 rounded-full bg-signal"
                            />
                          ) : (
                            <span
                              title={labels.statusRead}
                              className="inline-block h-2 w-2 rounded-full border border-rule"
                            />
                          )}
                        </div>
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          {lead.createdAt.slice(0, 10)}
                        </span>
                        <span className="flex min-w-0 flex-wrap items-center gap-2 text-ink">
                          <span className="wrap-break-word">{lead.name}</span>
                          {lead.replyCount > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-rule bg-canvas px-2 py-0.5 font-mono text-[10px] font-medium text-ink-muted tabular-nums">
                              <MessageSquare aria-hidden="true" className="h-2.5 w-2.5" />
                              <span>{lead.replyCount}</span>
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 break-all font-mono text-xs text-ink-body">
                          {lead.email}
                        </span>
                        <span className="font-mono text-xs uppercase text-ink-muted">
                          {lead.locale}
                        </span>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant={isUnread ? "primary" : "outline"}
                            onClick={() => handleInspect(lead)}
                          >
                            {labels.viewButton}
                          </Button>
                          {isConfirming ? (
                            <button
                              type="button"
                              onClick={() => void deleteLead(lead.id)}
                              className="rounded-full border border-error bg-error-tint px-3 py-1 font-mono text-[11px] font-medium text-error"
                            >
                              {labels.confirmDelete}
                            </button>
                          ) : (
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              aria-label={labels.deleteButton}
                              onClick={() => void deleteLead(lead.id)}
                              className="text-ink-muted hover:text-error"
                            >
                              <Trash2 aria-hidden="true" className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        <Dialog.Root
          open={selectedLead !== null}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedLead(null);
              setConfirmDeleteId(null);
            }
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-[2px]" />
            <Dialog.Content
              data-lenis-prevent
              className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(94vw,680px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-y-contain rounded-xl border border-rule bg-surface p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Dialog.Title className="text-lg font-semibold text-ink">
                      {selectedLead?.name ?? ""}
                    </Dialog.Title>
                    {selectedLead?.readAt ? (
                      <span className="inline-flex items-center gap-1 rounded-xs bg-canvas-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        <Check aria-hidden="true" className="h-3 w-3" />
                        {labels.statusRead}
                      </span>
                    ) : (
                      <span className="rounded-xs bg-signal px-2 py-0.5 font-mono text-[11px] text-canvas">
                        {labels.statusUnread}
                      </span>
                    )}
                  </div>
                  <Dialog.Description className="mt-0.5 break-all font-mono text-xs text-ink-muted">
                    {selectedLead?.email ?? ""}
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <Button size="icon" variant="ghost" aria-label={labels.dialogClose}>
                    <X aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Dialog.Close>
              </div>

              {selectedLead !== null && (
                <div className="mt-5 space-y-6">
                  <dl className="grid grid-cols-1 gap-3 border-b border-rule pb-4 font-mono text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-ink-muted">{labels.dialogReceived}</dt>
                      <dd className="mt-1 text-ink tabular-nums">
                        {selectedLead.createdAt.slice(0, 10)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">{labels.dialogExpires}</dt>
                      <dd className="mt-1 text-ink tabular-nums">
                        {selectedLead.expiresAt.slice(0, 10)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">{labels.dialogLocale}</dt>
                      <dd className="mt-1 uppercase text-ink">{selectedLead.locale}</dd>
                    </div>
                  </dl>

                  <div>
                    <p className="font-mono text-xs text-ink-muted">{labels.dialogMessage}</p>
                    <p className="mt-2 whitespace-pre-wrap rounded-lg border border-rule-subtle bg-canvas/70 p-4 text-sm leading-[1.68] text-ink">
                      {selectedLead.message}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-rule pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-xs font-medium text-ink-muted">
                        {labels.repliesHeading}
                      </p>
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                        {selectedLead.replyCount} {labels.repliesCountLabel}
                      </span>
                    </div>

                    {selectedLead.replies.length === 0 ? (
                      <p className="rounded-lg border border-rule-subtle bg-canvas/40 px-4 py-3 text-xs text-ink-muted">
                        {labels.noRepliesYet}
                      </p>
                    ) : (
                      <ol className="space-y-3">
                        {selectedLead.replies.map((reply) => (
                          <li
                            key={reply.id}
                            className="space-y-1.5 rounded-lg border border-rule bg-canvas/60 p-4 text-sm"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                              <span
                                className={
                                  reply.direction === "outbound"
                                    ? "rounded-xs bg-signal px-1.5 py-0.5 font-medium text-canvas"
                                    : "rounded-xs border border-rule bg-surface px-1.5 py-0.5 text-ink"
                                }
                              >
                                {reply.direction === "outbound"
                                  ? labels.directionOutbound
                                  : labels.directionInbound}
                              </span>
                              <span className="tabular-nums">
                                {formatTimestamp(reply.sentAt)} UTC
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-ink">{reply.subject}</p>
                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-body">
                              {reply.body}
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>

                  <form
                    ref={replyFormRef}
                    onSubmit={handleSendReply}
                    className="space-y-4 border-t border-rule pt-5"
                  >
                    <p className="font-mono text-xs font-medium text-ink-muted">
                      {labels.replyComposerHeading}
                    </p>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="lead-reply-subject"
                        className="block font-mono text-xs text-ink-muted"
                      >
                        {labels.replySubjectLabel}
                      </label>
                      <Input
                        id="lead-reply-subject"
                        type="text"
                        required
                        maxLength={200}
                        value={replySubject}
                        onChange={(event) => {
                          clientRequestIdRef.current = crypto.randomUUID();
                          setReplySubject(event.target.value);
                          setReplyError("");
                          setReplyNotice("");
                        }}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="lead-reply-body"
                        className="block font-mono text-xs text-ink-muted"
                      >
                        {labels.replyBodyLabel}
                      </label>
                      <textarea
                        id="lead-reply-body"
                        rows={4}
                        required
                        maxLength={10_000}
                        placeholder={labels.replyBodyPlaceholder}
                        value={replyBody}
                        onKeyDown={handleReplyTextareaKeyDown}
                        onChange={(event) => {
                          clientRequestIdRef.current = crypto.randomUUID();
                          setReplyBody(event.target.value);
                          setReplyError("");
                          setReplyNotice("");
                        }}
                        className="w-full touch-manipulation rounded-lg border border-rule bg-surface p-3 text-base text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:text-sm"
                      />
                    </div>

                    {replyError !== "" && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-error/40 bg-error-tint p-3 text-xs text-error"
                      >
                        <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{replyError}</span>
                      </div>
                    )}

                    {replyNotice !== "" && (
                      <output className="flex items-center gap-2 rounded-lg border border-verified/40 bg-verified-tint p-3 text-xs text-verified">
                        <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0" />
                        <span>{replyNotice}</span>
                      </output>
                    )}

                    <div className="flex justify-end">
                      <Button type="submit" size="sm" variant="primary" disabled={replySending}>
                        {replySending ? (
                          <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Send aria-hidden="true" className="h-3.5 w-3.5" />
                        )}
                        <span>{replySending ? labels.replySending : labels.replySend}</span>
                      </Button>
                    </div>
                  </form>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button asChild size="sm" variant="outline">
                        <a href={`mailto:${selectedLead.email}`}>
                          <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>{labels.replyEmail}</span>
                        </a>
                      </Button>
                      <CopyButton
                        value={selectedLead.email}
                        labelCopy={labels.copyEmail}
                        labelCopied={labels.emailCopied}
                        labelFailed={labels.copyFailed}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          void toggleLeadRead(selectedLead.id, Boolean(selectedLead.readAt))
                        }
                      >
                        {selectedLead.readAt ? labels.markUnread : labels.markRead}
                      </Button>
                      {confirmDeleteId === selectedLead.id ? (
                        <button
                          type="button"
                          onClick={() => void deleteLead(selectedLead.id)}
                          className="rounded-full border border-error bg-error-tint px-3 py-1 font-mono text-[11px] font-medium text-error"
                        >
                          {labels.confirmDelete}
                        </button>
                      ) : (
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          aria-label={labels.deleteButton}
                          onClick={() => void deleteLead(selectedLead.id)}
                          className="text-error hover:bg-error-tint"
                        >
                          <Trash2 aria-hidden="true" className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
};

export { AdminLeadsTable };
