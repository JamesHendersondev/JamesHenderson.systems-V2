"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, Edit3, Plus, RefreshCw, Search, ShieldAlert, Trash2, X } from "lucide-react";
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import type { AdminNoteDto, AdminNoteInput } from "@/server/contracts";

export interface AdminNotesManagerLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly backToConsole: string;
  readonly newNote: string;
  readonly editNote: string;
  readonly searchPlaceholder: string;
  readonly colDate: string;
  readonly colSlug: string;
  readonly colTitle: string;
  readonly colTopic: string;
  readonly colActions: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly deleteConfirm: string;
  readonly save: string;
  readonly saving: string;
  readonly cancel: string;
  readonly formSlug: string;
  readonly formTopic: string;
  readonly formPublishedAt: string;
  readonly formReadTime: string;
  readonly formTitleEn: string;
  readonly formTitleDe: string;
  readonly formSummaryEn: string;
  readonly formSummaryDe: string;
  readonly formP1En: string;
  readonly formP1De: string;
  readonly formP2En: string;
  readonly formP2De: string;
  readonly formSidenoteEn: string;
  readonly formSidenoteDe: string;
  readonly formCodeFilename: string;
  readonly formCodeLang: string;
  readonly formCodeSnippet: string;
  readonly loading: string;
  readonly unauthenticated: string;
  readonly loadError: string;
  readonly connectError: string;
  readonly deleteError: string;
  readonly saveError: string;
  readonly networkError: string;
  readonly editActionLabel: string;
  readonly deleteActionLabel: string;
  readonly refreshLabel: string;
}

interface AdminNotesManagerProps {
  readonly labels: AdminNotesManagerLabels;
}

const buildEmptyForm = (): AdminNoteInput => ({
  slug: "",
  topic: "distributed-systems",
  publishedAt: new Date().toISOString().slice(0, 10),
  readTimeMinutes: 5,
  titleEn: "",
  titleDe: "",
  summaryEn: "",
  summaryDe: "",
  p1En: "",
  p1De: "",
  p2En: "",
  p2De: "",
  sidenoteEn: "",
  sidenoteDe: "",
  codeFilename: "",
  codeLang: "typescript",
  codeSnippet: "",
});

const AdminNotesManager = ({ labels }: AdminNotesManagerProps) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [notes, setNotes] = useState<readonly AdminNoteDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<AdminNoteInput>(buildEmptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await fetch("/api/admin/notes", { cache: "no-store" });
      if (res.status === 401) {
        setLoadError(labels.unauthenticated);
        return;
      }
      if (!res.ok) {
        const problem = (await res.json().catch(() => null)) as {
          readonly detail?: unknown;
        } | null;
        setLoadError(typeof problem?.detail === "string" ? problem.detail : labels.loadError);
        return;
      }
      const body = (await res.json()) as {
        readonly notes: readonly AdminNoteDto[];
      };
      setNotes(body.notes);
    } catch {
      setLoadError(labels.connectError);
    } finally {
      setLoading(false);
    }
  }, [labels.connectError, labels.loadError, labels.unauthenticated]);

  useEffect(() => {
    void fetchNotes();
  }, [fetchNotes]);

  const openNewDialog = () => {
    setEditingId(null);
    setForm(buildEmptyForm());
    setErrorMsg("");
    setDialogOpen(true);
  };

  const openEditDialog = (note: AdminNoteDto) => {
    setEditingId(note.id);
    setForm({
      slug: note.slug,
      topic: note.topic,
      publishedAt: note.publishedAt,
      readTimeMinutes: note.readTimeMinutes,
      titleEn: note.titleEn,
      titleDe: note.titleDe,
      summaryEn: note.summaryEn,
      summaryDe: note.summaryDe,
      p1En: note.p1En,
      p1De: note.p1De,
      p2En: note.p2En,
      p2De: note.p2De,
      sidenoteEn: note.sidenoteEn ?? "",
      sidenoteDe: note.sidenoteDe ?? "",
      codeFilename: note.codeFilename ?? "",
      codeLang: note.codeLang,
      codeSnippet: note.codeSnippet ?? "",
      relatedCaseStudySlug: note.relatedCaseStudySlug,
    });
    setErrorMsg("");
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    setConfirmDeleteId(null);
    try {
      const res = await fetch(`/api/admin/notes?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setNotes((prev) => prev.filter((n) => n.id !== id));
      } else {
        setLoadError(labels.deleteError);
      }
    } catch {
      setLoadError(labels.deleteError);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    const isEdit = editingId !== null;
    const url = isEdit ? `/api/admin/notes?id=${editingId}` : "/api/admin/notes";
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const problem = (await res.json().catch(() => null)) as {
          readonly detail?: unknown;
          readonly fields?: Readonly<Record<string, string>>;
        } | null;

        if (problem?.fields !== undefined) {
          const summary = Object.entries(problem.fields)
            .map(([k, v]) => `${k}: ${v}`)
            .join(" · ");
          if (summary !== "") {
            setErrorMsg(summary);
            return;
          }
        }
        setErrorMsg(typeof problem?.detail === "string" ? problem.detail : labels.saveError);
        return;
      }

      setDialogOpen(false);
      await fetchNotes();
    } catch {
      setErrorMsg(labels.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      if (!submitting) {
        formRef.current?.requestSubmit();
      }
    }
  };

  const needle = search.trim().toLowerCase();
  const filtered = notes.filter(
    (n) =>
      needle === "" ||
      n.slug.toLowerCase().includes(needle) ||
      n.titleEn.toLowerCase().includes(needle) ||
      n.topic.toLowerCase().includes(needle),
  );

  const textareaClass =
    "w-full touch-manipulation rounded-lg border border-rule bg-surface p-2.5 text-base text-ink sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
  const selectClass =
    "w-full touch-manipulation rounded-lg border border-rule bg-surface px-3 py-2.5 text-base text-ink sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl space-y-8 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{labels.backToConsole}</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={labels.refreshLabel}
              onClick={() => void fetchNotes()}
            >
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
            <Button type="button" size="sm" variant="primary" onClick={openNewDialog}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              <span>{labels.newNote}</span>
            </Button>
          </div>
        </div>

        <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />

        {loadError !== "" && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-error/40 bg-error-tint p-4 text-sm text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{loadError}</span>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
            />
            <Input
              type="search"
              value={search}
              placeholder={labels.searchPlaceholder}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-9 pl-9"
            />
          </div>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {filtered.length} / {notes.length}
          </p>
        </div>

        {loading ? (
          <output className="block rounded-xl border border-rule bg-surface p-6 font-mono text-xs text-ink-muted">
            {labels.loading}
          </output>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-rule bg-surface p-10 text-center">
            <p className="text-base font-medium text-ink">{labels.emptyTitle}</p>
            <p className="mt-1 text-sm text-ink-body">{labels.emptyBody}</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-rule bg-surface">
            <div
              aria-hidden="true"
              className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium text-ink-muted md:grid md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.4fr)_130px_130px] md:gap-4"
            >
              <span>{labels.colDate}</span>
              <span>{labels.colSlug}</span>
              <span>{labels.colTitle}</span>
              <span>{labels.colTopic}</span>
              <span className="text-right">{labels.colActions}</span>
            </div>
            <ul className="divide-y divide-rule">
              {filtered.map((note) => {
                const isConfirming = confirmDeleteId === note.id;
                return (
                  <li
                    key={note.id}
                    className="grid grid-cols-1 gap-2 p-5 text-sm md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.4fr)_130px_130px] md:items-center md:gap-4"
                  >
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {note.publishedAt}
                    </span>
                    <Link
                      translate="no"
                      href={`/notes/${note.slug}`}
                      target="_blank"
                      className="font-mono text-xs font-medium text-signal-text hover:underline"
                    >
                      {note.slug}
                    </Link>
                    <span className="min-w-0 wrap-break-word font-medium text-ink">
                      {note.titleEn}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">{note.topic}</span>
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        aria-label={labels.editActionLabel}
                        onClick={() => openEditDialog(note)}
                      >
                        <Edit3 aria-hidden="true" className="h-4 w-4" />
                      </Button>
                      {isConfirming ? (
                        <button
                          type="button"
                          onClick={() => void handleDelete(note.id)}
                          className="rounded-full border border-error bg-error-tint px-3 py-1 font-mono text-[11px] font-medium text-error"
                        >
                          Confirm?
                        </button>
                      ) : (
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          aria-label={labels.deleteActionLabel}
                          onClick={() => void handleDelete(note.id)}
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

        <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[2px]" />
            <Dialog.Content
              data-lenis-prevent
              onKeyDown={handleDialogKeyDown}
              className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(94vw,740px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-y-contain rounded-2xl border border-rule bg-canvas p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-rule pb-4">
                <div>
                  <Dialog.Title className="text-lg font-medium text-ink">
                    {editingId ? labels.editNote : labels.newNote}
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    {editingId ? labels.editNote : labels.newNote}
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <Button size="icon" variant="ghost">
                    <X aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Dialog.Close>
              </div>

              {errorMsg !== "" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-error/40 bg-error-tint p-3 text-xs text-error"
                >
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="note-slug" className="block font-mono text-xs text-ink-muted">
                      {labels.formSlug}
                    </label>
                    <Input
                      id="note-slug"
                      spellCheck={false}
                      required
                      value={form.slug}
                      onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="note-topic" className="block font-mono text-xs text-ink-muted">
                      {labels.formTopic}
                    </label>
                    <select
                      id="note-topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          topic: e.target.value as AdminNoteInput["topic"],
                        }))
                      }
                      className={selectClass}
                    >
                      <option value="distributed-systems">distributed-systems</option>
                      <option value="cryptography">cryptography</option>
                      <option value="edge-runtime">edge-runtime</option>
                      <option value="security">security</option>
                      <option value="databases">databases</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-published-at"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formPublishedAt}
                    </label>
                    <Input
                      id="note-published-at"
                      required
                      value={form.publishedAt}
                      onChange={(e) => setForm((p) => ({ ...p, publishedAt: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-read-time"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formReadTime}
                    </label>
                    <Input
                      id="note-read-time"
                      type="number"
                      min={1}
                      max={120}
                      required
                      value={form.readTimeMinutes}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          readTimeMinutes: Number(e.target.value),
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-title-en"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formTitleEn}
                    </label>
                    <Input
                      id="note-title-en"
                      required
                      value={form.titleEn}
                      onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-title-de"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formTitleDe}
                    </label>
                    <Input
                      id="note-title-de"
                      required
                      value={form.titleDe}
                      onChange={(e) => setForm((p) => ({ ...p, titleDe: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-summary-en"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSummaryEn}
                    </label>
                    <textarea
                      id="note-summary-en"
                      rows={2}
                      required
                      value={form.summaryEn}
                      onChange={(e) => setForm((p) => ({ ...p, summaryEn: e.target.value }))}
                      className={textareaClass}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-summary-de"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSummaryDe}
                    </label>
                    <textarea
                      id="note-summary-de"
                      rows={2}
                      required
                      value={form.summaryDe}
                      onChange={(e) => setForm((p) => ({ ...p, summaryDe: e.target.value }))}
                      className={textareaClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="note-p1-en" className="block font-mono text-xs text-ink-muted">
                      {labels.formP1En}
                    </label>
                    <textarea
                      id="note-p1-en"
                      rows={3}
                      required
                      value={form.p1En}
                      onChange={(e) => setForm((p) => ({ ...p, p1En: e.target.value }))}
                      className={textareaClass}
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="note-p1-de" className="block font-mono text-xs text-ink-muted">
                      {labels.formP1De}
                    </label>
                    <textarea
                      id="note-p1-de"
                      rows={3}
                      required
                      value={form.p1De}
                      onChange={(e) => setForm((p) => ({ ...p, p1De: e.target.value }))}
                      className={textareaClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="note-p2-en" className="block font-mono text-xs text-ink-muted">
                      {labels.formP2En}
                    </label>
                    <textarea
                      id="note-p2-en"
                      rows={3}
                      required
                      value={form.p2En}
                      onChange={(e) => setForm((p) => ({ ...p, p2En: e.target.value }))}
                      className={textareaClass}
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="note-p2-de" className="block font-mono text-xs text-ink-muted">
                      {labels.formP2De}
                    </label>
                    <textarea
                      id="note-p2-de"
                      rows={3}
                      required
                      value={form.p2De}
                      onChange={(e) => setForm((p) => ({ ...p, p2De: e.target.value }))}
                      className={textareaClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="note-sidenote-en"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSidenoteEn}
                    </label>
                    <Input
                      id="note-sidenote-en"
                      value={form.sidenoteEn ?? ""}
                      onChange={(e) => setForm((p) => ({ ...p, sidenoteEn: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-sidenote-de"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formSidenoteDe}
                    </label>
                    <Input
                      id="note-sidenote-de"
                      value={form.sidenoteDe ?? ""}
                      onChange={(e) => setForm((p) => ({ ...p, sidenoteDe: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1 sm:col-span-2">
                    <label
                      htmlFor="note-code-filename"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formCodeFilename}
                    </label>
                    <Input
                      id="note-code-filename"
                      spellCheck={false}
                      value={form.codeFilename ?? ""}
                      onChange={(e) => setForm((p) => ({ ...p, codeFilename: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="note-code-lang"
                      className="block font-mono text-xs text-ink-muted"
                    >
                      {labels.formCodeLang}
                    </label>
                    <select
                      id="note-code-lang"
                      value={form.codeLang}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          codeLang: e.target.value as AdminNoteInput["codeLang"],
                        }))
                      }
                      className={selectClass}
                    >
                      <option value="typescript">typescript</option>
                      <option value="tsx">tsx</option>
                      <option value="bash">bash</option>
                      <option value="json">json</option>
                      <option value="sql">sql</option>
                      <option value="yaml">yaml</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="note-code-snippet"
                    className="block font-mono text-xs text-ink-muted"
                  >
                    {labels.formCodeSnippet}
                  </label>
                  <textarea
                    id="note-code-snippet"
                    rows={4}
                    spellCheck={false}
                    value={form.codeSnippet ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, codeSnippet: e.target.value }))}
                    className={`${textareaClass} font-mono`}
                  />
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-rule pt-4">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    {labels.cancel}
                  </Button>
                  <Button type="submit" size="sm" variant="primary" disabled={submitting}>
                    {submitting ? labels.saving : labels.save}
                  </Button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
};

export { AdminNotesManager };
