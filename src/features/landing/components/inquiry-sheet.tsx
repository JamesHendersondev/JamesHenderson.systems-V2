"use client";

import { ArrowRight, CheckCircle2, RefreshCw, ShieldAlert } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { StatusBeacon } from "@/components/ui/status-beacon";
import {
  type InquiryFieldErrors,
  type InquiryFieldKey,
  validateInquiryDraft,
} from "@/features/landing/lib/inquiry-validation";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { ContactRequestSchema, ContactSubmissionResponseSchema } from "@/server/contracts";

const REQUEST_TIMEOUT_MS = 15_000;

export interface InquiryLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly note: string;
  readonly emailLabel: string;
  readonly copyEmail: string;
  readonly emailCopied: string;
  readonly copyFailed: string;
  readonly availabilityLabel: string;
  readonly availabilityValue: string;
  readonly responseLabel: string;
  readonly responseValue: string;
  readonly nameLabel: string;
  readonly namePlaceholder: string;
  readonly emailFieldLabel: string;
  readonly emailPlaceholder: string;
  readonly messageLabel: string;
  readonly messagePlaceholder: string;
  readonly honeypotLabel: string;
  readonly verificationLabel: string;
  readonly verificationPending: string;
  readonly verificationRequired: string;
  readonly verificationVerified: string;
  readonly verificationSolving: string;
  readonly verificationFailed: string;
  readonly verificationReady: string;
  readonly verificationRetry: string;
  readonly submit: string;
  readonly submitting: string;
  readonly successTitle: string;
  readonly successBody: string;
  readonly errorGeneric: string;
  readonly errorNetwork: string;
  readonly privacyPrefix: string;
  readonly privacyLink: string;
}

interface InquirySheetProps {
  readonly locale: AppLocale;
  readonly email: string;
  readonly labels: InquiryLabels;
}

const clearFieldError = (prev: InquiryFieldErrors, field: InquiryFieldKey): InquiryFieldErrors => {
  if (prev[field] === undefined) {
    return prev;
  }
  const { [field]: _removed, ...rest } = prev;
  return rest;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";
type AltchaState = "unsolved" | "solving" | "verified" | "failed";

const solveChallenge = async (
  challenge: string,
  salt: string,
  maxNumber: number,
): Promise<number | null> => {
  const enc = new TextEncoder();
  const hexTarget = challenge.toLowerCase();

  for (let num = 0; num <= maxNumber; num++) {
    const data = enc.encode(`${salt}${num}`);
    const buf = await crypto.subtle.digest("SHA-256", data);
    const hex = Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    if (hex === hexTarget) {
      return num;
    }
  }
  return null;
};

const InquirySheet = ({ locale, email, labels }: InquirySheetProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const altchaStatusRef = useRef<AltchaState>("unsolved");
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [altchaToken, setAltchaToken] = useState("");
  const [altchaStatus, setAltchaStatus] = useState<AltchaState>("unsolved");
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [bannerMessage, setBannerMessage] = useState("");

  const updateAltchaStatus = useCallback((next: AltchaState) => {
    altchaStatusRef.current = next;
    setAltchaStatus(next);
  }, []);

  const triggerVerification = useCallback(
    async (force = false) => {
      if (
        !force &&
        (altchaStatusRef.current === "solving" || altchaStatusRef.current === "verified")
      ) {
        return;
      }
      setAltchaToken("");
      updateAltchaStatus("solving");

      try {
        const res = await fetch("/api/altcha", {
          method: "GET",
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });

        if (!res.ok) {
          updateAltchaStatus("failed");
          return;
        }

        const challenge = (await res.json()) as {
          readonly algorithm: string;
          readonly challenge: string;
          readonly maxnumber: number;
          readonly salt: string;
          readonly signature: string;
        };

        const solvedNumber = await solveChallenge(
          challenge.challenge,
          challenge.salt,
          challenge.maxnumber,
        );

        if (solvedNumber === null) {
          updateAltchaStatus("failed");
          return;
        }

        const payload = {
          algorithm: challenge.algorithm,
          challenge: challenge.challenge,
          number: solvedNumber,
          salt: challenge.salt,
          signature: challenge.signature,
        };

        const base64Token = btoa(JSON.stringify(payload));
        setAltchaToken(base64Token);
        updateAltchaStatus("verified");
      } catch {
        updateAltchaStatus("failed");
      }
    },
    [updateAltchaStatus],
  );

  useEffect(() => {
    const target = sectionRef.current;
    if (target === null || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void triggerVerification(false);
        }
      },
      { rootMargin: "160px 0px" },
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [triggerVerification]);

  const validateSingleField = (field: "name" | "email" | "message") => {
    const result = validateInquiryDraft({
      name,
      email: emailInput,
      message,
      locale,
      website,
    });
    if (result.success || result.errors[field] === undefined) {
      setFieldErrors((prev) => clearFieldError(prev, field));
      return;
    }
    const nextMessage = result.errors[field];
    setFieldErrors((prev) => ({ ...prev, [field]: nextMessage }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBannerMessage("");

    const draft = validateInquiryDraft({
      name,
      email: emailInput,
      message,
      locale,
      website,
    });
    if (!draft.success) {
      setFieldErrors(draft.errors);
      setStatus("idle");
      return;
    }

    setFieldErrors({});

    if (altchaToken.trim() === "") {
      setStatus("error");
      setBannerMessage(labels.verificationRequired);
      void triggerVerification(true);
      return;
    }

    const fullParsed = ContactRequestSchema.safeParse({
      ...draft.data,
      altcha: altchaToken,
    });
    if (!fullParsed.success) {
      setStatus("error");
      setBannerMessage(labels.verificationRequired);
      void triggerVerification(true);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(fullParsed.data),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) {
        const problem = (await response.json().catch(() => null)) as {
          readonly code?: unknown;
          readonly detail?: unknown;
          readonly fields?: Readonly<Record<string, string>>;
        } | null;

        if (problem?.fields !== undefined) {
          const serverErrors: InquiryFieldErrors = {};
          for (const key of ["name", "email", "message", "website", "altcha"] as const) {
            const fieldMsg = problem.fields[key];
            if (typeof fieldMsg === "string") {
              serverErrors[key] = fieldMsg;
            }
          }
          setFieldErrors(serverErrors);
        }

        if (
          problem?.code === "VERIFICATION_FAILED" ||
          problem?.code === "VERIFICATION_UNAVAILABLE" ||
          problem?.fields?.altcha !== undefined ||
          response.status === 503
        ) {
          void triggerVerification(true);
        }

        setStatus("error");
        setBannerMessage(
          typeof problem?.detail === "string" && problem.detail.trim() !== ""
            ? problem.detail
            : labels.errorGeneric,
        );
        return;
      }

      const payload: unknown = await response.json();
      const verified = ContactSubmissionResponseSchema.safeParse(payload);
      if (!verified.success) {
        setStatus("error");
        setBannerMessage(labels.errorGeneric);
        return;
      }

      setName("");
      setEmailInput("");
      setMessage("");
      setWebsite("");
      setAltchaToken("");
      updateAltchaStatus("unsolved");
      setStatus("success");
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === "TimeoutError";
      setStatus("error");
      setBannerMessage(isTimeout ? labels.errorNetwork : labels.errorGeneric);
    }
  };

  const isBusy = status === "submitting";

  return (
    <section
      ref={sectionRef}
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal>
          <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-sm border border-rule bg-surface lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)]">
            <div className="flex flex-col justify-between gap-8 border-b border-rule bg-canvas-subtle/50 p-7 sm:p-10 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <SectionIndex
                  index={labels.index}
                  label={labels.eyebrow}
                  heading={labels.title}
                  headingId="inquiry-heading"
                />
                <p className="text-sm leading-[1.65] text-pretty text-ink-body">{labels.note}</p>
              </div>

              <dl className="border-y border-rule text-xs">
                <div className="flex flex-col items-start gap-2 border-b border-rule py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.emailLabel}</dt>
                  <dd className="flex w-full flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${email}`}
                      className="break-all font-mono text-ink underline-offset-4 hover:underline"
                    >
                      {email}
                    </a>
                    <CopyButton
                      value={email}
                      labelCopy={labels.copyEmail}
                      labelCopied={labels.emailCopied}
                      labelFailed={labels.copyFailed}
                    />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.availabilityLabel}</dt>
                  <dd className="text-right text-ink">{labels.availabilityValue}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.responseLabel}</dt>
                  <dd className="text-right text-ink">{labels.responseValue}</dd>
                </div>
              </dl>
            </div>

            <div className="p-7 sm:p-10">
              {status === "success" ? (
                <output className="block rounded-sm border border-verified/40 bg-verified-tint p-6 text-ink">
                  <div className="flex items-center gap-2.5 text-verified">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0" />
                    <p className="text-sm font-semibold">{labels.successTitle}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-body">{labels.successBody}</p>
                </output>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                  <div
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="inquiry-website">{labels.honeypotLabel}</label>
                    <input
                      id="inquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(event) => setWebsite(event.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-name" className="block text-sm font-medium text-ink">
                      {labels.nameLabel}
                    </label>
                    <Input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder={labels.namePlaceholder}
                      value={name}
                      hasError={fieldErrors.name !== undefined}
                      aria-invalid={fieldErrors.name !== undefined}
                      aria-describedby={fieldErrors.name !== undefined ? "err-name" : undefined}
                      onFocus={() => void triggerVerification(false)}
                      onBlur={() => validateSingleField("name")}
                      onChange={(event) => {
                        setName(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "name"));
                      }}
                    />
                    {fieldErrors.name !== undefined && (
                      <p id="err-name" className="text-xs text-error">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-email" className="block text-sm font-medium text-ink">
                      {labels.emailFieldLabel}
                    </label>
                    <Input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder={labels.emailPlaceholder}
                      value={emailInput}
                      hasError={fieldErrors.email !== undefined}
                      aria-invalid={fieldErrors.email !== undefined}
                      aria-describedby={fieldErrors.email !== undefined ? "err-email" : undefined}
                      onFocus={() => void triggerVerification(false)}
                      onBlur={() => validateSingleField("email")}
                      onChange={(event) => {
                        setEmailInput(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "email"));
                      }}
                    />
                    {fieldErrors.email !== undefined && (
                      <p id="err-email" className="text-xs text-error">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-message" className="block text-sm font-medium text-ink">
                      {labels.messageLabel}
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={5}
                      required
                      placeholder={labels.messagePlaceholder}
                      value={message}
                      aria-invalid={fieldErrors.message !== undefined}
                      aria-describedby={
                        fieldErrors.message !== undefined ? "err-message" : undefined
                      }
                      onFocus={() => void triggerVerification(false)}
                      onBlur={() => validateSingleField("message")}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "message"));
                      }}
                      className={cn(
                        "w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink",
                        "transition-colors duration-150 ease-draft",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                        fieldErrors.message !== undefined
                          ? "border-error bg-error-tint/30"
                          : "border-rule hover:border-ink/40",
                      )}
                    />
                    {fieldErrors.message !== undefined && (
                      <p id="err-message" className="text-xs text-error">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-rule bg-canvas px-3.5 py-2.5 text-xs text-ink-muted">
                    <span className="font-mono font-medium uppercase tracking-[0.04em] text-ink">
                      {labels.verificationLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                      {altchaStatus === "verified" ? (
                        <>
                          <StatusBeacon variant="verified" pulse={false} />
                          <span className="text-verified">{labels.verificationVerified}</span>
                        </>
                      ) : altchaStatus === "solving" ? (
                        <>
                          <StatusBeacon variant="signal" pulse={true} />
                          <span className="text-signal-text">{labels.verificationSolving}</span>
                        </>
                      ) : altchaStatus === "failed" ? (
                        <>
                          <StatusBeacon variant="error" pulse={false} />
                          <span className="text-error">{labels.verificationFailed}</span>
                          <button
                            type="button"
                            onClick={() => void triggerVerification(true)}
                            className="ml-1 inline-flex min-h-6 items-center gap-1 rounded-xs border border-rule bg-surface px-2 py-0.5 text-ink hover:border-ink/40"
                          >
                            <RefreshCw aria-hidden="true" className="h-3 w-3" />
                            <span>{labels.verificationRetry}</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <StatusBeacon variant="muted" pulse={false} />
                          <span>{labels.verificationReady}</span>
                        </>
                      )}
                    </span>
                  </div>

                  {status === "error" && bannerMessage !== "" && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3 text-xs leading-relaxed text-error"
                    >
                      <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{bannerMessage}</span>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1">
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      disabled={isBusy || altchaStatus === "solving"}
                      className="w-full sm:w-auto sm:self-start"
                    >
                      <span>{isBusy ? labels.submitting : labels.submit}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {labels.privacyPrefix}{" "}
                      <Link
                        href="/privacy"
                        className="inline-flex min-h-6 items-center underline underline-offset-4 hover:text-ink"
                      >
                        {labels.privacyLink}
                      </Link>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </DraftReveal>
      </div>
    </section>
  );
};

export { InquirySheet };
