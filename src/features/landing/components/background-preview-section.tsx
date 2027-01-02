import { ArrowRight } from "lucide-react";
import { ScrambleLabel } from "@/components/ui/scramble-label";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { Link } from "@/i18n/navigation";

export interface BackgroundEntry {
  readonly period: string;
  readonly tag: string;
  readonly title: string;
  readonly summary: string;
}

export interface BackgroundPreviewLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly readAbout: string;
  readonly entries: readonly BackgroundEntry[];
}

interface BackgroundPreviewSectionProps {
  readonly labels: BackgroundPreviewLabels;
}

const BackgroundPreviewSection = ({ labels }: BackgroundPreviewSectionProps) => (
  <section
    aria-labelledby="background-preview-heading"
    className="border-y border-rule bg-canvas-subtle py-20 md:py-24"
  >
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2.5">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
            <ScrambleLabel text={`${labels.index} · ${labels.eyebrow}`} revealOnScroll />
          </p>
          <TextReveal
            as="h2"
            id="background-preview-heading"
            className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
          >
            {labels.title}
          </TextReveal>
          <p className="max-w-[58ch] text-base leading-relaxed text-ink-body">{labels.subtitle}</p>
        </div>
        <Link
          href="/about"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-text hover:underline"
        >
          <span>{labels.readAbout}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <StaggerReveal
        as="ol"
        stagger={0.07}
        distance={14}
        className="mt-10 grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {labels.entries.map((entry) => (
          <li key={`${entry.period}-${entry.title}`} className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-ink-muted tabular-nums">{entry.period}</span>
              <span className="rounded-full border border-rule bg-surface/60 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-signal-text">
                {entry.tag}
              </span>
            </div>
            <h3 className="text-base font-medium leading-snug text-ink">{entry.title}</h3>
            <p className="text-sm leading-relaxed text-ink-body">{entry.summary}</p>
          </li>
        ))}
      </StaggerReveal>
    </div>
  </section>
);

export { BackgroundPreviewSection };
