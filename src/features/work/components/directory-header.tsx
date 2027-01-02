import { DraftReveal } from "@/components/ui/draft-reveal";
import {
  DomainFilterBar,
  type DomainFilterLabels,
} from "@/features/work/components/domain-filter-bar";
import type { WorkFilterDomain } from "@/features/work/lib/work-filter";

interface DirectoryHeaderProps {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly repoCount: string;
  readonly activeDomain: WorkFilterDomain;
  readonly filterLabels: DomainFilterLabels;
  readonly onDomainChange?: (domain: WorkFilterDomain) => void;
}

const DirectoryHeader = ({
  index,
  eyebrow,
  title,
  subtitle,
  repoCount,
  activeDomain,
  filterLabels,
  onDomainChange,
}: DirectoryHeaderProps) => (
  <section aria-labelledby="work-directory-heading" className="pt-14 pb-10 sm:pt-16 md:pt-20">
    <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8 lg:px-12">
      <DraftReveal immediate distance={8} className="space-y-4">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
          {index} · {eyebrow}
        </p>
        <h1
          id="work-directory-heading"
          className="max-w-3xl text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.035em] text-balance text-ink"
        >
          {title}
        </h1>
        <p className="max-w-[62ch] text-base leading-[1.62] text-pretty text-ink-body">
          {subtitle}
        </p>
      </DraftReveal>

      <DraftReveal
        immediate
        delay={0.05}
        distance={8}
        className="flex flex-col gap-4 border-b border-rule pb-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <DomainFilterBar
          activeDomain={activeDomain}
          labels={filterLabels}
          {...(onDomainChange !== undefined ? { onSelectDomain: onDomainChange } : {})}
        />
        <p className="font-mono text-xs text-ink-muted tabular-nums">{repoCount}</p>
      </DraftReveal>
    </div>
  </section>
);

export { DirectoryHeader };
