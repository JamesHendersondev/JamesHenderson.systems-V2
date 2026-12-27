"use client";

import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Input } from "@/components/ui/input";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { ContactRequestSchema, ContactSubmissionResponseSchema } from "@/server/contracts";

const REQUEST_TIMEOUT_MS = 15_000;

const ContactDraftSchema = ContactRequestSchema.pick({
  name: true,
  email: true,
  message: true,
  locale: true,
  website: true,
});

export type InquiryFieldKey = "name" | "email" | "message" | "website" | "altcha";
export type InquiryFieldErrors = Partial<Record<InquiryFieldKey, string>>;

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

export const validateInquiryDraft = (draft: {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly locale: AppLocale;
  readonly website: string;
}) => {
  const result = ContactDraftSchema.safeParse(draft);
  if (result.success) {
    return { success: true as const, data: result.data };
  }

  const errors: InquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (
      (key === "name" || key === "email" || key === "message" || key === "website") &&
      errors[key] === undefined
    ) {
      errors[key] = issue.message;
    }
  }
  return { success: false as const, errors };
};

const clearFieldError = (prev: InquiryFieldErrors, field: InquiryFieldKey): InquiryFieldErrors => {
  if (prev[field] === undefined) {
    return prev;
  }
  const { [field]: _removed, ...rest } = prev;
  return rest;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const InquirySheet = ({ locale, email, labels }: InquirySheetProps) => {
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [altchaToken] = useState("");
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [bannerMessage, setBannerMessage] = useState("");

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
      return;
    }

    const fullParsed = ContactRequestSchema.safeParse({
      ...draft.data,
      altcha: altchaToken,
    });
    if (!fullParsed.success) {
      setStatus("error");
      setBannerMessage(labels.verificationRequired);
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
      setStatus("success");
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === "TimeoutError";
      setStatus("error");
      setBannerMessage(isTimeout ? labels.errorNetwork : labels.errorGeneric);
    }
  };

  const isBusy = status === "submitting";

  return (
    <section id="inquiry" aria-labelledby="inquiry-heading" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal>
          <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-sm border border-rule bg-surface lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
            <div className="flex flex-col justify-between gap-8 border-b border-rule bg-canvas-subtle/50 p-7 sm:p-10 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <SectionIndex index={labels.index} label={labels.eyebrow} heading={labels.title} />
                <p className="text-sm leading-[1.65] text-pretty text-ink-body">{labels.note}</p>
              </div>

              <dl className="divide-y divide-rule border-y text-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <dt className="font-mono text-ink-muted">{labels.emailLabel}</dt>
                  <dd className="flex flex-wrap items-center justify-end gap-2">
                    <a
                      href={`mailto:${email}`}
                      className="font-mono text-ink underline-offset-4 hover:underline"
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
                <div className="flex items-baseline justify-between gap-4 py-3.5">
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
                      aria-describedby={fieldErrors.name !== undefined ? "err-name" : undefined}
                      onBlur={() => validateSingleField("name")}
                      onChange={(event) => {
                        setName(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "name"));
                      }}
                    />
                    {fieldErrors.name !== undefined ? (
                      <p id="err-name" className="text-xs text-error">
                        {fieldErrors.name}
                      </p>
                    ) : null}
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
                      aria-describedby={fieldErrors.email !== undefined ? "err-email" : undefined}
                      onBlur={() => validateSingleField("email")}
                      onChange={(event) => {
                        setEmailInput(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "email"));
                      }}
                    />
                    {fieldErrors.email !== undefined ? (
                      <p id="err-email" className="text-xs text-error">
                        {fieldErrors.email}
                      </p>
                    ) : null}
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
                      aria-invalid={fieldErrors.message !== undefined || undefined}
                      aria-describedby={
                        fieldErrors.message !== undefined ? "err-message" : undefined
                      }
                      onBlur={() => validateSingleField("message")}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        setFieldErrors((prev) => clearFieldError(prev, "message"));
                      }}
                      className={cn(
                        "w-full rounded-sm border bg-surface px-3 py-2 text-sm placeholder:text-ink-muted",
                        "transition-colors duration-150 ease-draft",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                        fieldErrors.message !== undefined
                          ? "border-error bg-error-tint/30"
                          : "border-rule hover:border-ink/40",
                      )}
                    />
                    {fieldErrors.message !== undefined ? (
                      <p id="err-message" className="text-xs text-error">
                        {fieldErrors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="rounded-sm border border-rule bg-canvas px-3.5 py-3 text-xs leading-relaxed text-ink-muted">
                    <span className="font-mono font-medium uppercase tracking-[0.04em] text-ink">
                      {labels.verificationLabel}
                    </span>
                    <p className="mt-1">{labels.verificationPending}</p>
                  </div>

                  {status === "error" && bannerMessage !== "" ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-3 text-xs leading-relaxed text-error"
                    >
                      <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{bannerMessage}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-3 pt-1">
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      disabled={isBusy}
                      className="w-full sm:w-auto sm:self-start"
                    >
                      <span>{isBusy ? labels.submitting : labels.submit}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {labels.privacyPrefix}{" "}
                      <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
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
