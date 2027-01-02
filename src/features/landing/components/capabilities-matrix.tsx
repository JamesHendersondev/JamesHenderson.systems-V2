import { StaggerReveal } from "@/components/ui/stagger-reveal";

export interface CapabilityColumn {
  readonly num: string;
  readonly title: string;
  readonly body: string;
  readonly stack: string;
}

export interface CapabilitiesMatrixLabels {
  readonly caption: string;
  readonly columns: readonly CapabilityColumn[];
}

interface CapabilitiesMatrixProps {
  readonly labels: CapabilitiesMatrixLabels;
}

const CapabilitiesMatrix = ({ labels }: CapabilitiesMatrixProps) => (
  <section aria-label="Core capabilities" className="pt-8 pb-20 md:pt-10 md:pb-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <StaggerReveal
        stagger={0.08}
        distance={16}
        className="grid grid-cols-1 border-t border-rule pt-10 md:grid-cols-3 md:gap-0 md:pt-12"
      >
        {labels.columns.map((column, idx) => (
          <div
            key={column.num}
            className={
              idx === 0
                ? "flex flex-col border-b border-rule-subtle py-6 md:border-b-0 md:py-0 md:pr-8 lg:pr-10"
                : "flex flex-col border-b border-rule-subtle py-6 md:border-b-0 md:border-l md:border-rule md:py-0 md:px-8 lg:px-10"
            }
          >
            <span className="font-mono text-xs text-ink-muted tabular-nums">{column.num}</span>
            <h3 className="mt-2.5 text-lg font-medium tracking-[-0.015em] text-ink">
              {column.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{column.body}</p>
            <p className="mt-auto pt-5 font-mono text-xs text-ink-muted">{column.stack}</p>
          </div>
        ))}
      </StaggerReveal>
      <p className="mt-8 font-mono text-xs text-ink-muted">{labels.caption}</p>
    </div>
  </section>
);

export { CapabilitiesMatrix };
