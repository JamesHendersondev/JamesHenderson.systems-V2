import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import type { FeaturedProject, ProjectStatusKey } from "@/config/projects";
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
  readonly labels: WorkCardGridLabels;
}

const WorkCardGrid = ({ projects, labels }: WorkCardGridProps) => (
  <section className="pb-16 md:pb-24">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      {projects.length === 0 ? (
        <div className="rounded-sm border border-rule bg-surface p-10 text-center">
          <h2 className="text-lg font-semibold text-ink">{labels.emptyTitle}</h2>
          <p className="mt-2 text-sm text-ink-body">{labels.emptyBody}</p>
          <Button asChild size="sm" variant="outline" className="mt-5">
            <Link href="/work">{labels.resetFilter}</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, idx) => {
            const safeRepoUrl = toSafeHref(project.repoUrl);
            const safeLiveUrl = project.liveUrl !== null ? toSafeHref(project.liveUrl) : null;
            const isLcp = idx === 0;
            const isFeaturedSpan = projects.length % 2 === 1 && idx === projects.length - 1;

            return (
              <DraftReveal
                key={project.slug}
                delay={idx * 0.05}
                className={cn("flex min-w-0", isFeaturedSpan ? "md:col-span-2" : "")}
              >
                <article
                  className={cn(
                    "group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-sm border border-rule bg-surface transition-colors duration-150 ease-draft hover:border-ink/40",
                    isFeaturedSpan ? "md:grid md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]" : "",
                  )}
                >
                  <div
                    className={cn(
                      "relative aspect-video overflow-hidden border-b border-rule bg-canvas-subtle",
                      isFeaturedSpan ? "md:h-full md:aspect-auto md:border-r md:border-b-0" : "",
                    )}
                  >
                    <Image
                      src={project.platePath}
                      alt={`${project.name} — ${labels.plateAltSuffix}`}
                      width={1344}
                      height={756}
                      {...(isLcp ? { preload: true, fetchPriority: "high" as const } : {})}
                      sizes={
                        isFeaturedSpan
                          ? "(max-width: 767px) 92vw, 50vw"
                          : "(max-width: 767px) 92vw, 46vw"
                      }
                      className="h-full w-full object-cover transition-transform duration-200 ease-draft group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                        {project.index} · {labels.domains[project.domain]}
                      </p>
                      <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums">
                        {project.testSummary}
                      </span>
                    </div>

                    <h2 className="mt-3 min-w-0 wrap-break-word text-xl font-semibold tracking-tight text-ink">
                      {project.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      {labels.descriptions[project.slug]}
                    </p>
                    <p className="mt-2.5 border-l-2 border-signal pl-2.5 text-xs font-medium leading-snug text-ink-body">
                      {labels.keyFixes[project.slug]}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-xs border border-rule bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        {labels.statuses[project.statusKey]}
                      </span>
                      <span className="rounded-xs border border-rule bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        {project.licenseLabel}
                      </span>
                    </div>
                    <p className="mt-2.5 pb-5 font-mono text-xs leading-relaxed text-ink-muted">
                      {project.stackSummary}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex min-h-7 items-center gap-1.5 text-sm font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                      >
                        <span>{labels.readCaseStudy}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-150 ease-draft group-hover/link:translate-x-0.5"
                        />
                      </Link>
                      <div className="flex items-center gap-4">
                        {safeLiveUrl !== null ? (
                          <a
                            href={safeLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-7 items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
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
                            className="inline-flex min-h-7 items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                          >
                            <span>{labels.sourceRepo}</span>
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              </DraftReveal>
            );
          })}
        </div>
      )}
    </div>
  </section>
);

export { WorkCardGrid };
