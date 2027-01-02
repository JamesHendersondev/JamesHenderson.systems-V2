"use client";

import { RubberSegment } from "@/components/ui/rubber-segment";
import { WORK_FILTER_DOMAINS, type WorkFilterDomain } from "@/features/work/lib/work-filter";
import { usePathname, useRouter } from "@/i18n/navigation";

export interface DomainFilterLabels {
  readonly filterLabel: string;
  readonly all: string;
  readonly "auth-edge": string;
  readonly backend: string;
  readonly cli: string;
  readonly web: string;
}

interface DomainFilterBarProps {
  readonly activeDomain: WorkFilterDomain;
  readonly labels: DomainFilterLabels;
}

const DomainFilterBar = ({ activeDomain, labels }: DomainFilterBarProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const items = WORK_FILTER_DOMAINS.map((domain) => ({
    value: domain,
    label: labels[domain],
  }));

  const handleChange = (selected: string) => {
    const nextDomain = selected as WorkFilterDomain;
    const nextUrl = nextDomain === "all" ? pathname : `${pathname}?domain=${nextDomain}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <RubberSegment
      items={items}
      value={activeDomain}
      onChange={handleChange}
      aria-label={labels.filterLabel}
      equalSlots={false}
      stretch={95}
      squash={2.5}
      draggable
    />
  );
};

export { DomainFilterBar };
