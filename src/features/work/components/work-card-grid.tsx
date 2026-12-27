import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import type { FeaturedProject } from "@/config/projects";
import { Link } from "@/i18n/navigation";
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
            return (
              <DraftReveal key={project.slug} delay={idx * 0.05} className="flex">
                <article className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-rule bg-surface transition-colors duration-150 ease-draft hover:border-ink/40">
                  <div className="flex items-center justify-between gap-2 border-b border-rule bg-canvas-subtle px-4 py-2.5">
                    <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                      {project.index}
                    </span>
                    <span className="rounded-xs border border-rule bg-surface px-2 py-0.5 font-mono text-xs text-ink-muted">
                      {labels.domains[project.domain]}
                    </span>
                  </div>

                  <div className="relative aspect-video overflow-hidden border-b border-rule bg-canvas-subtle">
                    <Image
                      src={project.platePath}
                      alt={`${project.name} — ${labels.plateAltSuffix}`}
                      width={1344}
                      height={756}
                      {...(isLcp ? { preload: true, fetchPriority: "high" as const } : {})}
                      sizes="(max-width: 767px) 92vw, 46vw"
                      className="h-full w-full object-cover transition-transform duration-200 ease-draft group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-3 sm:gap-y-1">
                      <h2 className="min-w-0 wrap-break-word text-lg font-semibold tracking-tight text-ink lg:text-xl">
                        {project.name}
                      </h2>
                      <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums">
                        {project.testSummary}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      {labels.descriptions[project.slug]}
                    </p>
                    <p className="mt-2 pb-5 font-mono text-xs leading-relaxed text-ink-muted">
                      {project.stackSummary}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-rule-subtle pt-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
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
                            className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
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
                            className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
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
