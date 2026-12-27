"use client";

import { ArrowRight, LogOut, ShieldAlert } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useState } from "react";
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
  readonly signIn: string;
  readonly signingIn: string;
  readonly signOut: string;
  readonly invalidCredentials: string;
  readonly rateLimited: string;
  readonly serverError: string;
  readonly checkingSession: string;
  readonly statsInquiries: string;
  readonly statsLatency: string;
  readonly statsRelay: string;
  readonly relayStatusNote: string;
  readonly leadsLink: string;
  readonly sessionExpires: string;
}

interface AdminConsoleProps {
  readonly labels: AdminConsoleLabels;
}

type ConsoleState = "checking" | "signed-out" | "signed-in";

const AdminConsole = ({ labels }: AdminConsoleProps) => {
  const [state, setState] = useState<ConsoleState>("checking");
  const [passkey, setPasskey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [leadCount, setLeadCount] = useState<number | null>(null);
  const [queryLatencyMs, setQueryLatencyMs] = useState<number | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/leads", {
        method: "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (response.status === 401) {
        setState("signed-out");
        return;
      }
      if (!response.ok) {
        setErrorMessage(labels.serverError);
        return;
      }
      const parsed = AdminLeadsResponseSchema.safeParse(await response.json());
      if (parsed.success) {
        setLeadCount(parsed.data.total);
        setQueryLatencyMs(parsed.data.queryLatencyMs);
      }
    } catch {
      setErrorMessage(labels.serverError);
    }
  }, [labels.serverError]);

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
    setExpiresAt("");
    setState("signed-out");
  };

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl space-y-8 px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionIndex label={labels.eyebrow} heading={labels.title} headingLevel="h1" />
          {state === "signed-in" && (
            <Button type="button" size="sm" variant="outline" onClick={handleSignOut}>
              <LogOut aria-hidden="true" className="h-4 w-4" />
              <span>{labels.signOut}</span>
            </Button>
          )}
        </div>

        {state === "checking" && (
          <output className="block rounded-sm border border-rule bg-surface p-6 font-mono text-xs text-ink-muted">
            {labels.checkingSession}
          </output>
        )}

        {errorMessage !== "" && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3.5 text-xs text-error"
          >
            <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {state === "signed-out" && (
          <form
            onSubmit={handleSignIn}
            className="max-w-md space-y-5 rounded-sm border border-rule bg-surface p-6 sm:p-8"
          >
            <p className="text-sm text-ink-body">{labels.signInHint}</p>
            <div className="space-y-1.5">
              <label htmlFor="admin-passkey" className="block text-sm font-medium text-ink">
                {labels.passkeyLabel}
              </label>
              <Input
                id="admin-passkey"
                name="passkey"
                type="password"
                autoComplete="current-password"
                required
                value={passkey}
                onChange={(event) => setPasskey(event.target.value)}
              />
            </div>
            <Button type="submit" size="md" variant="primary" disabled={submitting}>
              {submitting ? labels.signingIn : labels.signIn}
            </Button>
          </form>
        )}

        {state === "signed-in" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 rounded-sm border border-rule bg-surface sm:grid-cols-3">
              <div className="border-b border-rule p-6 sm:border-r sm:border-b-0">
                <p className="font-mono text-xs text-ink-muted">{labels.statsInquiries}</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-ink tabular-nums">
                  {leadCount !== null ? String(leadCount) : "—"}
                </p>
              </div>
              <div className="border-b border-rule p-6 sm:border-r sm:border-b-0">
                <p className="font-mono text-xs text-ink-muted">{labels.statsLatency}</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-ink tabular-nums">
                  {queryLatencyMs !== null ? `${queryLatencyMs} ms` : "—"}
                </p>
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-ink-muted">{labels.statsRelay}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-body">
                  {labels.relayStatusNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-5">
              {expiresAt !== "" && (
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {labels.sessionExpires}: {expiresAt}
                </p>
              )}
              <Button asChild size="md" variant="primary">
                <Link href="/admin/leads">
                  <span>{labels.leadsLink}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export { AdminConsole };
