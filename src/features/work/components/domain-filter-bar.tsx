"use client";

import { WORK_FILTER_DOMAINS, type WorkFilterDomain } from "@/features/work/lib/work-filter";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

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

  const handleSelect = (domain: WorkFilterDomain) => {
    const nextUrl = domain === "all" ? pathname : `${pathname}?domain=${domain}`;
    router.replace(nextUrl, { scroll: false });
  };

  return (
    <fieldset
      aria-label={labels.filterLabel}
      className="flex flex-wrap items-center gap-1.5 border-0 p-0 sm:gap-2"
    >
      {WORK_FILTER_DOMAINS.map((domain) => {
        const isActive = activeDomain === domain;
        return (
          <button
            key={domain}
            type="button"
            aria-pressed={isActive}
            onClick={() => handleSelect(domain)}
            className={cn(
              "inline-flex min-h-9 items-center rounded-sm border px-2.5 py-1.5 font-mono text-xs font-medium sm:px-3.5",
              "transition-colors duration-150 ease-draft",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
              isActive
                ? "border-ink bg-ink text-canvas"
                : "border-rule bg-surface text-ink-body hover:border-ink/40 hover:text-ink",
            )}
          >
            {labels[domain]}
          </button>
        );
      })}
    </fieldset>
  );
};

export { DomainFilterBar };
