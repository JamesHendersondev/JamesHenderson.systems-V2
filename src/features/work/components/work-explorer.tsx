"use client";

import { useState } from "react";
import type { FeaturedProject } from "@/config/projects";
import { DirectoryHeader } from "@/features/work/components/directory-header";
import type { DomainFilterLabels } from "@/features/work/components/domain-filter-bar";
import { WorkCardGrid, type WorkCardGridLabels } from "@/features/work/components/work-card-grid";
import type { WorkFilterDomain } from "@/features/work/lib/work-filter";

interface WorkExplorerProps {
  readonly projects: readonly FeaturedProject[];
  readonly initialDomain: WorkFilterDomain;
  readonly header: {
    readonly index: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly repoCount: string;
  };
  readonly filterLabels: DomainFilterLabels;
  readonly cardLabels: WorkCardGridLabels;
}

const WorkExplorer = ({
  projects,
  initialDomain,
  header,
  filterLabels,
  cardLabels,
}: WorkExplorerProps) => {
  const [activeDomain, setActiveDomain] = useState<WorkFilterDomain>(initialDomain);

  const handleSelectDomain = (nextDomain: WorkFilterDomain) => {
    setActiveDomain(nextDomain);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextDomain === "all") {
        url.searchParams.delete("domain");
      } else {
        url.searchParams.set("domain", nextDomain);
      }
      window.history.replaceState(null, "", url.toString());
    }
  };

  return (
    <>
      <DirectoryHeader
        index={header.index}
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        repoCount={header.repoCount}
        activeDomain={activeDomain}
        filterLabels={filterLabels}
        onDomainChange={handleSelectDomain}
      />
      <WorkCardGrid
        projects={projects}
        activeDomain={activeDomain}
        onResetDomain={() => handleSelectDomain("all")}
        labels={cardLabels}
      />
    </>
  );
};

export { WorkExplorer };
