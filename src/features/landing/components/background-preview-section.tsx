import { ArrowRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";

export interface BackgroundEntry {
  readonly period: string;
  readonly title: string;
  readonly kind: string;
  readonly summary: string;
}

export interface BackgroundPreviewLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly experienceLabel: string;
  readonly educationLabel: string;
  readonly readAbout: string;
  readonly experience: readonly BackgroundEntry[];
  readonly education: readonly BackgroundEntry[];
}

interface BackgroundPreviewSectionProps {
  readonly labels: BackgroundPreviewLabels;
}

const BackgroundPreviewSection = ({ labels }: BackgroundPreviewSectionProps) => (
  <section aria-labelledby="background-preview-heading" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="background-preview-heading"
          subtitle={labels.subtitle}
          aside={
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span>{labels.readAbout}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
              />
            </Link>
          }
        />
      </DraftReveal>

      <DraftReveal delay={0.06} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            {labels.experienceLabel}
          </p>
          <ul className="mt-5 divide-y divide-rule-subtle">
            {labels.experience.map((item) => (
              <li key={`${item.period}-${item.title}`} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-signal-text">
                  {item.kind}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-sm border border-rule bg-surface p-6 sm:p-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            {labels.educationLabel}
          </p>
          <ul className="mt-5 divide-y divide-rule-subtle">
            {labels.education.map((item) => (
              <li key={`${item.period}-${item.title}`} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-signal-text">
                  {item.kind}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </DraftReveal>
    </div>
  </section>
);

export { BackgroundPreviewSection };
