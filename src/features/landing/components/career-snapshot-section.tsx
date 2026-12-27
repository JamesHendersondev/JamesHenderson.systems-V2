import { DraftReveal } from "@/components/ui/draft-reveal";

export interface CareerSnapshotItem {
  readonly label: string;
  readonly value: string;
}

interface CareerSnapshotSectionProps {
  readonly heading: string;
  readonly items: readonly CareerSnapshotItem[];
}

const CareerSnapshotSection = ({ heading, items }: CareerSnapshotSectionProps) => (
  <section aria-labelledby="career-snapshot-heading" className="border-y border-rule bg-surface/65">
    <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-16">
      <h2 id="career-snapshot-heading" className="sr-only">
        {heading}
      </h2>
      <DraftReveal>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                {item.label}
              </dt>
              <dd className="text-sm font-medium leading-snug text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </DraftReveal>
    </div>
  </section>
);

export { CareerSnapshotSection };
