import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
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
  readonly activeDomain: WorkFilterDomain;
  readonly filterLabels: DomainFilterLabels;
}

const DirectoryHeader = ({
  index,
  eyebrow,
  title,
  subtitle,
  activeDomain,
  filterLabels,
}: DirectoryHeaderProps) => (
  <section aria-labelledby="work-directory-heading" className="pt-14 pb-10 sm:pt-16 md:pt-20">
    <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8 lg:px-16">
      <DraftReveal immediate distance={8}>
        <SectionIndex
          index={index}
          label={eyebrow}
          heading={title}
          headingId="work-directory-heading"
          headingLevel="h1"
          subtitle={subtitle}
        />
      </DraftReveal>
      <DraftReveal immediate delay={0.06} distance={8}>
        <DomainFilterBar activeDomain={activeDomain} labels={filterLabels} />
      </DraftReveal>
    </div>
  </section>
);

export { DirectoryHeader };
