import { ElasticDivider } from "@/components/ui/elastic-divider";
import { type CloudTag, MagneticTagCloud } from "@/components/ui/magnetic-tag-cloud";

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

const STACK_CLOUD_TAGS: readonly CloudTag[] = [
  { label: "TypeScript", tone: "ink" },
  { label: "Next.js 16", tone: "outline" },
  { label: "PostgreSQL", tone: "signal" },
  { label: "Node.js", tone: "outline" },
  { label: "Drizzle", tone: "outline" },
  { label: "Redis", tone: "ink" },
  { label: "Workers", tone: "outline" },
  { label: "Zod", tone: "outline" },
  { label: "Vitest", tone: "outline" },
  { label: "Playwright", tone: "outline" },
];

const CapabilitiesMatrix = ({ labels }: CapabilitiesMatrixProps) => (
  <section aria-label="Core capabilities" className="pt-4 pb-16 md:pt-6 md:pb-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <ElasticDivider />

      <StaggerReveal
        stagger={0.08}
        distance={16}
        className="grid grid-cols-1 pt-6 md:grid-cols-3 md:gap-0 md:pt-8"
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

      <div className="mt-10 border-t border-rule pt-6">
        <MagneticTagCloud tags={STACK_CLOUD_TAGS} />
        <p className="mt-2 text-center font-mono text-xs text-ink-muted">{labels.caption}</p>
      </div>
    </div>
  </section>
);

export { CapabilitiesMatrix };
