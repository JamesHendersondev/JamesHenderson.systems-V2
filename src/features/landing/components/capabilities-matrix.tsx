import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";

export interface CapabilityColumn {
  readonly num: string;
  readonly title: string;
  readonly body: string;
  readonly stack: string;
}

export interface CapabilitiesMatrixLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly caption: string;
  readonly columns: readonly CapabilityColumn[];
}

interface CapabilitiesMatrixProps {
  readonly labels: CapabilitiesMatrixLabels;
}

const CapabilitiesMatrix = ({ labels }: CapabilitiesMatrixProps) => (
  <section aria-labelledby="capabilities-heading" className="py-20 md:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      <DraftReveal>
        <SectionIndex
          index={labels.index}
          label={labels.eyebrow}
          heading={labels.title}
          headingId="capabilities-heading"
        />
      </DraftReveal>

      <DraftReveal delay={0.06} className="mt-10 md:mt-12">
        <div className="grid grid-cols-1 rounded-sm border border-rule bg-surface md:grid-cols-3">
          {labels.columns.map((column) => (
            <div
              key={column.num}
              className="flex flex-col border-b border-rule p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:p-10"
            >
              <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                {column.num}
              </span>
              <h3 className="mt-3 text-[clamp(1.15rem,1.7vw,1.35rem)] font-semibold tracking-tight text-ink">
                {column.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-pretty text-ink-body">{column.body}</p>
              <p className="mt-auto border-t border-rule-subtle pt-4 font-mono text-xs text-ink-muted">
                {column.stack}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-xs text-ink-muted">{labels.caption}</p>
      </DraftReveal>
    </div>
  </section>
);

export { CapabilitiesMatrix };
