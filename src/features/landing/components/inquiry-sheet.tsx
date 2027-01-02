"use client";

import { CheckCircle2, RefreshCw, RotateCcw, ShieldAlert } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { CopyButton } from "@/components/ui/copy-button";
import { FluxBar } from "@/components/ui/flux-bar";
import { FoldSendButton } from "@/components/ui/fold-send-button";
import { Input } from "@/components/ui/input";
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
  readonly hideHeader?: boolean;
  readonly darkBand?: boolean;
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

const FIELD_INPUT_IDS: Readonly<Record<"name" | "email" | "message", string>> = {
  name: "inquiry-name",
  email: "inquiry-email",
  message: "inquiry-message",
};

const InquirySheet = ({
  locale,
  email,
  labels,
  hideHeader = false,
  darkBand = false,
}: InquirySheetProps) => {
  const prefersReduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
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

        setAltchaToken(btoa(JSON.stringify(payload)));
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

  const focusFirstInvalid = (errors: InquiryFieldErrors) => {
    for (const key of ["name", "email", "message"] as const) {
      if (errors[key] !== undefined) {
        document.getElementById(FIELD_INPUT_IDS[key])?.focus();
        return;
      }
    }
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
      const hasVisibleFieldError =
        draft.errors.name !== undefined ||
        draft.errors.email !== undefined ||
        draft.errors.message !== undefined;
      if (hasVisibleFieldError) {
        setStatus("idle");
        focusFirstInvalid(draft.errors);
      } else {
        setStatus("error");
        setBannerMessage(draft.errors.website ?? labels.errorGeneric);
      }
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
      setBannerMessage(fullParsed.error.issues[0]?.message ?? labels.verificationRequired);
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
          focusFirstInvalid(serverErrors);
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

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setBannerMessage("");
    setFieldErrors({});
    void triggerVerification(true);
  };

  return (
    <section
      ref={sectionRef}
      id="inquiry"
      aria-labelledby={hideHeader ? undefined : "inquiry-heading"}
      className={cn(
        "scroll-mt-16 py-20 md:py-28",
        darkBand ? "surface-dark bg-canvas text-ink" : "",
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-16">
          <div className="space-y-8">
            {!hideHeader ? (
              <div className="space-y-3">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                  {labels.index} · {labels.eyebrow}
                </p>
                <h2
                  id="inquiry-heading"
                  className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-balance text-ink"
                >
                  {labels.title}
                </h2>
                <p className="max-w-md text-base leading-relaxed text-ink-body">{labels.note}</p>
              </div>
            ) : null}

            <dl className="border-y border-rule text-xs">
              <div className="flex flex-col items-start gap-2 border-b border-rule py-4">
                <dt className="font-mono text-ink-muted">{labels.emailLabel}</dt>
                <dd className="flex w-full flex-wrap items-center justify-between gap-2">
                  <a
                    translate="no"
                    href={`mailto:${email}`}
                    className="break-all font-mono text-sm text-ink underline-offset-4 hover:underline"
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
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <dt className="font-mono text-ink-muted">{labels.availabilityLabel}</dt>
                <dd className="text-right text-ink">{labels.availabilityValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <dt className="font-mono text-ink-muted">{labels.responseLabel}</dt>
                <dd className="text-right text-ink">{labels.responseValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono text-ink-muted">COLOMBO</dt>
                <dd className="text-right text-ink">
                  <ColomboClock />
                </dd>
              </div>
            </dl>
          </div>

          <div
            className={cn(
              "flex min-h-135 flex-col justify-center overflow-hidden rounded-2xl p-6 sm:p-9",
              darkBand ? "glass-card" : "surface-elevated border border-rule bg-surface",
            )}
          >
            {status === "submitting" ? (
              <div className="mb-5">
                <FluxBar />
              </div>
            ) : null}

            {status === "success" ? (
              <m.output
                initial={prefersReduced ? false : { opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-1 flex-col justify-between gap-8 py-2 text-ink"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-verified/35 bg-verified-tint text-verified">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <p className="text-xl font-medium tracking-tight text-ink">
                      {labels.successTitle}
                    </p>
                    <p className="max-w-md text-sm leading-relaxed text-ink-body">
                      {labels.successBody}
                    </p>
                  </div>
                </div>

                <dl className="border-y border-rule text-xs">
                  <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                    <dt className="font-mono text-ink-muted">{labels.responseLabel}</dt>
                    <dd className="text-right text-ink">{labels.responseValue}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                    <dt className="font-mono text-ink-muted">{labels.emailLabel}</dt>
                    <dd translate="no" className="text-right font-mono text-ink">
                      {email}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="font-mono text-ink-muted">COLOMBO</dt>
                    <dd className="text-right text-ink">
                      <ColomboClock />
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Button type="button" size="md" variant="outline" onClick={handleReset}>
                    <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>
                      {locale === "de" ? "Weitere Nachricht senden" : "Send another message"}
                    </span>
                  </Button>
                  <Link
                    href="/privacy"
                    className="font-mono text-xs text-ink-muted underline underline-offset-4 hover:text-ink"
                  >
                    {labels.privacyLink}
                  </Link>
                </div>
              </m.output>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative space-y-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-9999px] h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="inquiry-hp-field">{labels.honeypotLabel}</label>
                  <input
                    id="inquiry-hp-field"
                    name="hp_field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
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
                    spellCheck={false}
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
                    aria-describedby={fieldErrors.message !== undefined ? "err-message" : undefined}
                    onFocus={() => void triggerVerification(false)}
                    onBlur={() => validateSingleField("message")}
                    onKeyDown={handleTextareaKeyDown}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      setFieldErrors((prev) => clearFieldError(prev, "message"));
                    }}
                    className={cn(
                      "w-full touch-manipulation rounded-lg border bg-surface px-3.5 py-2.5 text-base text-ink sm:text-sm",
                      "transition-colors duration-150 ease-out-expo",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                      fieldErrors.message !== undefined
                        ? "border-error bg-error-tint/40"
                        : "border-rule hover:border-ink/35",
                    )}
                  />
                  {fieldErrors.message !== undefined && (
                    <p id="err-message" className="text-xs text-error">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rule bg-canvas-subtle/60 px-3.5 py-2.5 text-xs text-ink-muted">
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
                        <StatusBeacon variant="signal" pulse />
                        <span className="text-signal-text">{labels.verificationSolving}</span>
                      </>
                    ) : altchaStatus === "failed" ? (
                      <>
                        <StatusBeacon variant="error" pulse={false} />
                        <span className="text-error">{labels.verificationFailed}</span>
                        <button
                          type="button"
                          onClick={() => void triggerVerification(true)}
                          className="ml-1 inline-flex min-h-6 items-center gap-1 rounded-full border border-rule bg-surface px-2.5 py-0.5 text-ink hover:border-ink/40"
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
                    className="flex items-start gap-2 rounded-lg border border-error/40 bg-error-tint p-3 text-xs leading-relaxed text-error"
                  >
                    <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{bannerMessage}</span>
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-1">
                  <FoldSendButton
                    status={status}
                    label={labels.submit}
                    pendingLabel={labels.submitting}
                    successLabel={labels.successTitle}
                    retryLabel={labels.submit}
                    disabled={altchaStatus === "solving"}
                  />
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
      </div>
    </section>
  );
};

export { InquirySheet };
