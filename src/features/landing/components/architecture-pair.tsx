import { ArrowRight } from "lucide-react";
import { AuthGateSvg } from "@/components/schematics/auth-gate-svg";
import { OutboxRelaySvg } from "@/components/schematics/outbox-relay-svg";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { Link } from "@/i18n/navigation";

export interface ArchitecturePairLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly fig01Label: string;
  readonly fig01SvgTitle: string;
  readonly fig01SvgDesc: string;
  readonly fig01Title: string;
  readonly fig01Body: string;
  readonly fig01Link: string;
  readonly fig02Label: string;
  readonly fig02SvgTitle: string;
  readonly fig02SvgDesc: string;
  readonly fig02Title: string;
  readonly fig02Body: string;
  readonly fig02Link: string;
}

interface ArchitecturePairProps {
  readonly labels: ArchitecturePairLabels;
}

const ArchitecturePair = ({ labels }: ArchitecturePairProps) => (
  <section aria-labelledby="architecture-heading" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="architecture-heading"
          subtitle={labels.subtitle}
        />
      </DraftReveal>

      <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2">
        <DraftReveal className="flex">
          <article className="flex w-full flex-col rounded-sm border border-rule bg-surface p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.fig01Label}
            </p>
            <div className="my-7 rounded-xs border border-rule-subtle bg-canvas/70 p-4">
              <OutboxRelaySvg title={labels.fig01SvgTitle} description={labels.fig01SvgDesc} />
            </div>
            <h3 className="text-[clamp(1.15rem,1.8vw,1.4rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              {labels.fig01Title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-[1.62] text-pretty text-ink-body">
              {labels.fig01Body}
            </p>
            <Link
              href="/work/sonderix-core"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span>{labels.fig01Link}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
              />
            </Link>
          </article>
        </DraftReveal>

        <DraftReveal delay={0.08} className="flex">
          <article className="flex w-full flex-col rounded-sm border border-rule bg-surface p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.fig02Label}
            </p>
            <div className="my-7 rounded-xs border border-rule-subtle bg-canvas/70 p-4">
              <AuthGateSvg title={labels.fig02SvgTitle} description={labels.fig02SvgDesc} />
            </div>
            <h3 className="text-[clamp(1.15rem,1.8vw,1.4rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              {labels.fig02Title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-[1.62] text-pretty text-ink-body">
              {labels.fig02Body}
            </p>
            <Link
              href="/work/axiom-auth"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span>{labels.fig02Link}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
              />
            </Link>
          </article>
        </DraftReveal>
      </div>
    </div>
  </section>
);

export { ArchitecturePair };
