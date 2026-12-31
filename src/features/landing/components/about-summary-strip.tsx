import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

export interface AboutSummaryLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly copy: string;
  readonly baseLabel: string;
  readonly baseValue: string;
  readonly timezoneLabel: string;
  readonly timezoneValue: string;
  readonly workLabel: string;
  readonly workValue: string;
  readonly readBio: string;
  readonly resumeCta: string;
}

interface AboutSummaryStripProps {
  readonly labels: AboutSummaryLabels;
  readonly resumePdfPath: string;
}

const AboutSummaryStrip = ({ labels, resumePdfPath }: AboutSummaryStripProps) => {
  const safeResumeHref = toSafeHref(resumePdfPath);

  return (
    <section aria-labelledby="about-strip-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal className="border-t border-rule pt-12 md:pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
            <div className="space-y-6">
              <SectionIndex
                index={labels.index}
                label={labels.eyebrow}
                heading={labels.title}
                headingId="about-strip-heading"
              />
              <p className="max-w-[62ch] text-base leading-[1.68] text-pretty text-ink-body">
                {labels.copy}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  <span>{labels.readBio}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                  />
                </Link>
                {safeResumeHref !== null ? (
                  <a
                    href={safeResumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-ink-body transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                  >
                    <span>{labels.resumeCta}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : null}
              </div>
            </div>

            <dl className="border-y border-rule font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <dt className="text-ink-muted">{labels.baseLabel}</dt>
                <dd className="text-right text-ink">{labels.baseValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                <dt className="text-ink-muted">{labels.timezoneLabel}</dt>
                <dd className="text-right text-ink tabular-nums">{labels.timezoneValue}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="text-ink-muted">{labels.workLabel}</dt>
                <dd className="text-right text-ink">{labels.workValue}</dd>
              </div>
            </dl>
          </div>
        </DraftReveal>
      </div>
    </section>
  );
};

export { AboutSummaryStrip };
