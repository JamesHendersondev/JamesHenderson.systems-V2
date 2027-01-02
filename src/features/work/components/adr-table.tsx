import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TextReveal } from "@/components/ui/text-reveal";

export interface AdrRowItem {
  readonly id: string;
  readonly decision: string;
  readonly chosenOver: string;
  readonly reason: string;
  readonly tradeOff: string;
}

interface AdrTableProps {
  readonly heading: string;
  readonly cols: {
    readonly decision: string;
    readonly chosenOver: string;
    readonly reason: string;
    readonly tradeOff: string;
  };
  readonly rows: readonly AdrRowItem[];
}

const AdrTable = ({ heading, cols, rows }: AdrTableProps) => (
  <div className="space-y-5">
    <TextReveal as="h2" className="text-xl font-semibold tracking-tight text-ink">
      {heading}
    </TextReveal>
    <div className="overflow-hidden rounded-sm border border-rule bg-surface">
      <div
        aria-hidden="true"
        className="hidden border-b border-rule bg-canvas-subtle/60 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-4 md:gap-6"
      >
        <span>{cols.decision}</span>
        <span>{cols.chosenOver}</span>
        <span>{cols.reason}</span>
        <span>{cols.tradeOff}</span>
      </div>
      <StaggerReveal as="ul" stagger={0.07} distance={10}>
        {rows.map((row) => (
          <li
            key={row.id}
            className="grid grid-cols-1 gap-4 border-b border-rule p-5 text-sm md:grid-cols-4 md:gap-6"
          >
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">
                {cols.decision}
              </p>
              <p className="mt-1 font-semibold text-ink md:mt-0">{row.decision}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">
                {cols.chosenOver}
              </p>
              <p className="mt-1 text-ink-body md:mt-0">{row.chosenOver}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">{cols.reason}</p>
              <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{row.reason}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted md:hidden">
                {cols.tradeOff}
              </p>
              <p className="mt-1 leading-relaxed text-ink-body md:mt-0">{row.tradeOff}</p>
            </div>
          </li>
        ))}
      </StaggerReveal>
    </div>
  </div>
);

export { AdrTable };
