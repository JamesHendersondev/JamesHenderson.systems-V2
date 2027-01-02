import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FlipReveal, FlipRevealItem } from "@/components/ui/flip-reveal";
import type { FeaturedProject, ProjectStatusKey } from "@/config/projects";
import type { WorkFilterDomain } from "@/features/work/lib/work-filter";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { toSafeHref } from "@/lib/safe-href";
import type { CaseStudySlug } from "@/server/contracts";

export interface WorkCardGridLabels {
  readonly readCaseStudy: string;
  readonly sourceRepo: string;
  readonly liveDemo: string;
  readonly plateAltSuffix: string;
  readonly emptyTitle: string;
  readonly emptyBody: string;
  readonly resetFilter: string;
  readonly flagshipLabel: string;
  readonly galleryLabel: string;
  readonly evolutionLabel: string;
  readonly evolutionSubtitle: string;
  readonly descriptions: Readonly<Record<CaseStudySlug, string>>;
  readonly keyFixes: Readonly<Record<CaseStudySlug, string>>;
  readonly statuses: Readonly<Record<ProjectStatusKey, string>>;
  readonly domains: {
    readonly "auth-edge": string;
    readonly backend: string;
    readonly cli: string;
    readonly web: string;
  };
}

interface WorkCardGridProps {
  readonly projects: readonly FeaturedProject[];
  readonly activeDomain: WorkFilterDomain;
  readonly onResetDomain?: () => void;
  readonly labels: WorkCardGridLabels;
}

const StandardProjectCard = ({
  project,
  labels,
  darkVariant = false,
  horizontal = false,
}: {
  readonly project: FeaturedProject;
  readonly labels: WorkCardGridLabels;
  readonly darkVariant?: boolean;
  readonly horizontal?: boolean;
}) => {
  const safeRepoUrl = toSafeHref(project.repoUrl);
  const safeLiveUrl = project.liveUrl !== null ? toSafeHref(project.liveUrl) : null;

  return (
    <article
      className={cn(
        "card-lift group w-full min-w-0 overflow-hidden rounded-2xl border border-rule p-2",
        horizontal
          ? "grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
          : "flex h-full flex-col",
        darkVariant ? "surface-dark bg-canvas text-ink" : "surface-elevated bg-surface",
      )}
    >
      <div
        className={cn(
          "aspect-video overflow-hidden rounded-lg bg-canvas-subtle",
          horizontal ? "lg:aspect-auto lg:h-full" : "",
        )}
      >
        <Image
          src={project.platePath}
          alt={`${project.name} — ${labels.plateAltSuffix}`}
          width={1344}
          height={756}
          sizes={horizontal ? "(max-width: 1023px) 92vw, 54vw" : "(max-width: 767px) 92vw, 46vw"}
          className="plate-frame h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.02]"
        />
      </div>

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col",
          horizontal ? "p-6 sm:p-8 lg:p-10" : "p-5 sm:p-6",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
            {project.index} · {labels.domains[project.domain]}
          </p>
          <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums">
            {project.testSummary}
          </span>
        </div>

        <h2
          translate="no"
          className={cn(
            "mt-3 min-w-0 wrap-break-word font-medium text-ink",
            horizontal
              ? "text-[clamp(1.65rem,2.6vw,2.25rem)] tracking-[-0.03em]"
              : "text-xl tracking-[-0.02em]",
          )}
        >
          {project.name}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-body">
          {labels.descriptions[project.slug]}
        </p>
        <p className="mt-3 border-l-2 border-signal pl-3 text-xs font-medium leading-snug text-ink-muted">
          {labels.keyFixes[project.slug]}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
            {labels.statuses[project.statusKey]}
          </span>
          <span className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
            {project.licenseLabel}
          </span>
        </div>
        <p className="mt-3 pb-5 font-mono text-xs leading-relaxed text-ink-muted">
          {project.stackSummary}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="group/link inline-flex min-h-8 items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
          >
            <span>{labels.readCaseStudy}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-150 ease-out-expo group-hover/link:translate-x-0.5"
            />
          </Link>
          <div className="flex items-center gap-4">
            {safeLiveUrl !== null ? (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-7 items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
              >
                <span>{labels.liveDemo}</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {safeRepoUrl !== null ? (
              <a
                href={safeRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-7 items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
              >
                <span>{labels.sourceRepo}</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
};

const WorkCardGrid = ({ projects, activeDomain, onResetDomain, labels }: WorkCardGridProps) => {
  const keys = activeDomain === "all" ? ["all"] : [activeDomain];

  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-rule bg-surface p-10 text-center">
            <h2 className="text-lg font-medium text-ink">{labels.emptyTitle}</h2>
            <p className="mt-2 text-sm text-ink-body">{labels.emptyBody}</p>
            {onResetDomain !== undefined ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="mt-5"
                onClick={onResetDomain}
              >
                {labels.resetFilter}
              </Button>
            ) : (
              <Button asChild size="sm" variant="outline" className="mt-5">
                <Link href="/work">{labels.resetFilter}</Link>
              </Button>
            )}
          </div>
        ) : (
          <FlipReveal
            keys={keys}
            showClass="flex"
            hideClass="hidden"
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {projects.map((project, idx) => (
              <FlipRevealItem
                key={project.slug}
                flipKey={project.domain}
                className={idx === 0 ? "md:col-span-2" : undefined}
              >
                <StandardProjectCard
                  project={project}
                  labels={labels}
                  darkVariant={idx === 0 || project.slug === "james-systems"}
                  horizontal={idx === 0}
                />
              </FlipRevealItem>
            ))}
          </FlipReveal>
        )}
      </div>
    </section>
  );
};

export { WorkCardGrid };
