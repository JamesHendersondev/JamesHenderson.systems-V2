import { ArrowRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";

export interface ProcessStepItem {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  readonly active: boolean;
}

export interface ProcessTimelineLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly footerNote: string;
  readonly cta: string;
  readonly steps: readonly ProcessStepItem[];
}

interface ProcessTimelineProps {
  readonly labels: ProcessTimelineLabels;
}

const ProcessTimeline = ({ labels }: ProcessTimelineProps) => (
  <section id="process" aria-labelledby="process-heading" className="scroll-mt-20 py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="process-heading"
          subtitle={labels.subtitle}
        />
      </DraftReveal>

      <DraftReveal delay={0.06} className="mt-12 md:mt-14">
        <ol className="relative grid grid-cols-1 gap-8 border-l-[1.5px] border-rule pl-6 md:grid-cols-4 md:gap-8 md:border-t-[1.5px] md:border-l-0 md:pt-8 md:pl-0">
          {labels.steps.map((step) => (
            <li key={step.num} className="relative space-y-2.5">
              <span
                aria-hidden="true"
                className={
                  step.active
                    ? "absolute top-1 -left-7.75 h-3 w-3 rounded-xs border border-signal bg-signal md:-top-9.75 md:left-0"
                    : "absolute top-1 -left-7.75 h-3 w-3 rounded-xs border-[1.5px] border-ink bg-canvas md:-top-9.75 md:left-0"
                }
              />
              <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                {step.num}
              </p>
              <h3 className="text-[clamp(1.1rem,1.5vw,1.25rem)] font-semibold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.6] text-pretty text-ink-body">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 border-t border-rule-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-body">{labels.footerNote}</p>
          <Link
            href="/process"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <span>{labels.cta}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </DraftReveal>
    </div>
  </section>
);

export { ProcessTimeline };
