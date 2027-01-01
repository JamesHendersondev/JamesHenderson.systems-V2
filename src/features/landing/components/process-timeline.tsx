import { ArrowRight } from "lucide-react";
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
  readonly cta: string;
  readonly steps: readonly ProcessStepItem[];
}

interface ProcessTimelineProps {
  readonly labels: ProcessTimelineLabels;
}

const ProcessTimeline = ({ labels }: ProcessTimelineProps) => (
  <section
    id="process"
    aria-labelledby="process-heading"
    className="scroll-mt-16 pt-20 pb-12 md:pt-28 md:pb-16"
  >
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2.5">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
            {labels.index} · {labels.eyebrow}
          </p>
          <h2
            id="process-heading"
            className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
          >
            {labels.title}
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-ink-body">{labels.subtitle}</p>
        </div>
        <Link
          href="/process"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-text hover:underline"
        >
          <span>{labels.cta}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <ol className="relative mt-12 grid grid-cols-1 gap-8 border-l border-rule pl-6 md:grid-cols-4 md:gap-8 md:border-t md:border-l-0 md:pt-8 md:pl-0">
        {labels.steps.map((step) => (
          <li key={step.num} className="relative space-y-2">
            <span
              aria-hidden="true"
              className={
                step.active
                  ? "absolute top-1.5 -left-7.25 h-2.5 w-2.5 rounded-full bg-signal md:-top-9.25 md:left-0"
                  : "absolute top-1.5 -left-7.25 h-2.5 w-2.5 rounded-full border border-ink bg-canvas md:-top-9.25 md:left-0"
              }
            />
            <p className="font-mono text-xs text-ink-muted tabular-nums">{step.num}</p>
            <h3 className="text-lg font-medium tracking-[-0.015em] text-ink">{step.title}</h3>
            <p className="text-sm leading-relaxed text-ink-body">{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export { ProcessTimeline };
