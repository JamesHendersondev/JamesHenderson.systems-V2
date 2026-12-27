"use client";

import {
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import { AdminLeadsResponseSchema } from "@/server/contracts";

export interface AdminConsoleLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly signInHint: string;
  readonly passkeyLabel: string;
  readonly passkeyPlaceholder: string;
  readonly showPasskey: string;
  readonly hidePasskey: string;
  readonly signIn: string;
  readonly signingIn: string;
  readonly signOut: string;
  readonly refresh: string;
  readonly invalidCredentials: string;
  readonly rateLimited: string;
  readonly serverError: string;
  readonly checkingSession: string;
  readonly authMethodLabel: string;
  readonly authMethodValue: string;
  readonly cookieLabel: string;
  readonly cookieValue: string;
  readonly rateLimitLabel: string;
  readonly rateLimitValue: string;
  readonly statsInquiries: string;
  readonly statsLatency: string;
  readonly statsNotes: string;
  readonly leadsLink: string;
  readonly notesLink: string;
  readonly sessionExpires: string;
}

interface AdminConsoleProps {
  readonly labels: AdminConsoleLabels;
}

type ConsoleState = "checking" | "signed-out" | "signed-in";

const AdminConsole = ({ labels }: AdminConsoleProps) => {
  const [state, setState] = useState<ConsoleState>("checking");
  const [passkey, setPasskey] = useState("");
  const [revealPasskey, setRevealPasskey] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [leadCount, setLeadCount] = useState<number | null>(null);
  const [queryLatencyMs, setQueryLatencyMs] = useState<number | null>(null);
  const [notesCount, setNotesCount] = useState<number | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      const [leadsRes, notesRes] = await Promise.all([
        fetch("/api/admin/leads", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(10_000),
        }),
        fetch("/api/admin/notes", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(10_000),
        }),
      ]);

      if (leadsRes.status === 401 || notesRes.status === 401) {
        setState("signed-out");
        return;
      }

      if (leadsRes.ok) {
        const parsedLeads = AdminLeadsResponseSchema.safeParse(await leadsRes.json());
        if (parsedLeads.success) {
          setLeadCount(parsedLeads.data.total);
          setQueryLatencyMs(parsedLeads.data.queryLatencyMs);
        }
      }

      if (notesRes.ok) {
        const notesData = (await notesRes.json()) as {
          readonly total?: unknown;
        };
        if (typeof notesData.total === "number") {
          setNotesCount(notesData.total);
        }
      }
      setErrorMessage("");
    } catch {
      setErrorMessage("Could not load summary statistics from database.");
    }
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/auth", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(8_000),
        });
        if (res.status === 401) {
          setState("signed-out");
          return;
        }
        if (!res.ok) {
          setErrorMessage(labels.serverError);
          setState("signed-out");
          return;
        }
        const body = (await res.json()) as { readonly expiresAt?: unknown };
        setExpiresAt(typeof body.expiresAt === "string" ? body.expiresAt : "");
        setState("signed-in");
        await loadSummary();
      } catch {
        setErrorMessage(labels.serverError);
        setState("signed-out");
      }
    };
    void checkAuth();
  }, [labels.serverError, loadSummary]);

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ passkey }),
        signal: AbortSignal.timeout(10_000),
      });

      if (res.status === 401) {
        setErrorMessage(labels.invalidCredentials);
        return;
      }
      if (res.status === 429) {
        setErrorMessage(labels.rateLimited);
        return;
      }
      if (!res.ok) {
        setErrorMessage(labels.serverError);
        return;
      }

      const body = (await res.json()) as { readonly expiresAt?: unknown };
      setExpiresAt(typeof body.expiresAt === "string" ? body.expiresAt : "");
      setPasskey("");
      setRevealPasskey(false);
      setState("signed-in");
      await loadSummary();
    } catch {
      setErrorMessage(labels.serverError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMessage("");
    try {
      await fetch("/api/admin/auth", {
        method: "DELETE",
        signal: AbortSignal.timeout(8_000),
      });
    } catch {
      setErrorMessage(labels.serverError);
    }
    setLeadCount(null);
    setQueryLatencyMs(null);
    setNotesCount(null);
    setExpiresAt("");
    setState("signed-out");
  };

  if (state === "checking") {
    return (
      <section className="flex min-h-[calc(100svh-180px)] items-center justify-center px-5 py-16">
        <output className="inline-flex items-center gap-2.5 rounded-sm border border-rule bg-surface px-5 py-3 font-mono text-xs text-ink-muted">
          <Lock aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{labels.checkingSession}</span>
        </output>
      </section>
    );
  }

  if (state === "signed-out") {
    return (
      <section className="flex min-h-[calc(100svh-180px)] items-center px-5 py-16 sm:px-8 lg:px-16">
        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-rule bg-surface md:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)]">
          <div className="flex flex-col justify-between gap-8 border-b border-rule bg-canvas-subtle/60 p-7 sm:p-10 md:border-r md:border-b-0">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 text-ink">
                <BrandMark className="h-5 w-5" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  {labels.eyebrow}
                </span>
              </div>
              <h1 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                {labels.title}
              </h1>
              <p className="text-sm leading-[1.65] text-pretty text-ink-body">
                {labels.signInHint}
              </p>
            </div>

            <dl className="border-y border-rule font-mono text-xs">
              <div className="flex items-baseline justify-between gap-3 border-b border-rule py-3">
                <dt className="text-ink-muted">{labels.authMethodLabel}</dt>
                <dd className="text-right text-ink">{labels.authMethodValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-rule py-3">
                <dt className="text-ink-muted">{labels.cookieLabel}</dt>
                <dd className="text-right text-ink">{labels.cookieValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-3">
                <dt className="text-ink-muted">{labels.rateLimitLabel}</dt>
                <dd className="text-right text-ink tabular-nums">{labels.rateLimitValue}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <form onSubmit={handleSignIn} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="admin-passkey" className="block text-sm font-medium text-ink">
                  {labels.passkeyLabel}
                </label>
                <div className="relative">
                  <Input
                    id="admin-passkey"
                    name="passkey"
                    type={revealPasskey ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder={labels.passkeyPlaceholder}
                    required
                    value={passkey}
                    onChange={(event) => setPasskey(event.target.value)}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    aria-label={revealPasskey ? labels.hidePasskey : labels.showPasskey}
                    onClick={() => setRevealPasskey((prev) => !prev)}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-1 text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    {revealPasskey ? (
                      <EyeOff aria-hidden="true" className="h-4 w-4" />
                    ) : (
                      <Eye aria-hidden="true" className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMessage !== "" && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3 text-xs leading-relaxed text-error"
                >
                  <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                variant="primary"
                disabled={submitting}
                className="w-full"
              >
                <span>{submitting ? labels.signingIn : labels.signIn}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl space-y-8 px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
          <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />
          <div className="flex items-center gap-2.5">
            <Button type="button" size="sm" variant="outline" onClick={() => void loadSummary()}>
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{labels.refresh}</span>
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={handleSignOut}>
              <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{labels.signOut}</span>
            </Button>
          </div>
        </div>

        {errorMessage !== "" && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3.5 text-xs text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 rounded-sm border border-rule bg-surface sm:grid-cols-3">
          <div className="border-b border-rule p-6 sm:border-r sm:border-b-0 sm:p-8">
            <p className="font-mono text-xs text-ink-muted">{labels.statsInquiries}</p>
            <p className="mt-3 font-mono text-3xl font-semibold text-ink tabular-nums">
              {leadCount !== null ? String(leadCount) : "—"}
            </p>
          </div>
          <div className="border-b border-rule p-6 sm:border-r sm:border-b-0 sm:p-8">
            <p className="font-mono text-xs text-ink-muted">{labels.statsLatency}</p>
            <p className="mt-3 font-mono text-3xl font-semibold text-ink tabular-nums">
              {queryLatencyMs !== null ? `${queryLatencyMs} ms` : "—"}
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-mono text-xs text-ink-muted">{labels.statsNotes}</p>
            <p className="mt-3 font-mono text-3xl font-semibold text-ink tabular-nums">
              {notesCount !== null ? String(notesCount) : "—"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-sm border border-rule bg-surface p-6">
            <div>
              <h2 className="text-base font-semibold text-ink">{labels.leadsLink}</h2>
              <p className="mt-1 text-xs text-ink-body">
                Inspect, reply to, mark read/unread, and delete incoming contact submissions.
              </p>
            </div>
            <Button asChild size="md" variant="primary" className="self-start">
              <Link href="/admin/leads">
                <span>{labels.leadsLink}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-sm border border-rule bg-surface p-6">
            <div>
              <h2 className="text-base font-semibold text-ink">{labels.notesLink}</h2>
              <p className="mt-1 text-xs text-ink-body">
                Create, edit, and publish engineering notes directly to the PostgreSQL database.
              </p>
            </div>
            <Button asChild size="md" variant="outline" className="self-start">
              <Link href="/admin/notes">
                <FileText aria-hidden="true" className="h-4 w-4" />
                <span>{labels.notesLink}</span>
              </Link>
            </Button>
          </div>
        </div>

        {expiresAt !== "" && (
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {labels.sessionExpires}: {expiresAt}
          </p>
        )}
      </div>
    </section>
  );
};

export { AdminConsole };
