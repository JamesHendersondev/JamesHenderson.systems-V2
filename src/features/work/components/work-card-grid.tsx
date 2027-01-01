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
  readonly labels: WorkCardGridLabels;
}

const StandardProjectCard = ({
  project,
  labels,
  darkVariant = false,
}: {
  readonly project: FeaturedProject;
  readonly labels: WorkCardGridLabels;
  readonly darkVariant?: boolean;
}) => {
  const safeRepoUrl = toSafeHref(project.repoUrl);
  const safeLiveUrl = project.liveUrl !== null ? toSafeHref(project.liveUrl) : null;

  return (
    <article
      className={cn(
        "card-lift group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-rule p-2",
        darkVariant ? "surface-dark bg-canvas text-ink" : "surface-elevated bg-surface",
      )}
    >
      <div className="aspect-video overflow-hidden rounded-lg bg-canvas-subtle">
        <Image
          src={project.platePath}
          alt={`${project.name} — ${labels.plateAltSuffix}`}
          width={1344}
          height={756}
          sizes="(max-width: 767px) 92vw, 46vw"
          className="plate-frame h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
            {project.index} · {labels.domains[project.domain]}
          </p>
          <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums">
            {project.testSummary}
          </span>
        </div>

        <h3
          translate="no"
          className="mt-3 min-w-0 wrap-break-word text-xl font-medium tracking-[-0.02em] text-ink"
        >
          {project.name}
        </h3>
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

const WorkCardGrid = ({ projects, labels }: WorkCardGridProps) => {
  const isFullShowcase = projects.length === 5;
  const flagship = isFullShowcase ? projects[0] : undefined;
  const galleryPair = isFullShowcase ? projects.slice(1, 3) : [];
  const evolutionPair = isFullShowcase ? projects.slice(3, 5) : [];

  return (
    <section className="pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-rule bg-surface p-10 text-center">
            <h2 className="text-lg font-medium text-ink">{labels.emptyTitle}</h2>
            <p className="mt-2 text-sm text-ink-body">{labels.emptyBody}</p>
            <Button asChild size="sm" variant="outline" className="mt-5">
              <Link href="/work">{labels.resetFilter}</Link>
            </Button>
          </div>
        ) : isFullShowcase && flagship !== undefined ? (
          <div className="space-y-14">
            <div className="space-y-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                {labels.flagshipLabel}
              </p>
              <DraftReveal>
                <article className="surface-dark card-lift group grid grid-cols-1 overflow-hidden rounded-2xl border border-rule bg-canvas p-2 text-ink lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
                  <div className="aspect-video overflow-hidden rounded-lg bg-[#0d1422] lg:aspect-auto lg:h-full">
                    <Image
                      src={flagship.platePath}
                      alt={`${flagship.name} — ${labels.plateAltSuffix}`}
                      width={1344}
                      height={756}
                      preload
                      fetchPriority="high"
                      sizes="(max-width: 1023px) 92vw, 54vw"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted tabular-nums">
                        <span>
                          {flagship.index} · {labels.domains[flagship.domain]}
                        </span>
                        <span className="text-signal-text">{flagship.testSummary}</span>
                      </div>
                      <h2
                        translate="no"
                        className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium tracking-[-0.03em] text-ink"
                      >
                        {flagship.name}
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-body sm:text-base">
                        {labels.descriptions[flagship.slug]}
                      </p>
                      <p className="border-l-2 border-signal pl-3 text-xs font-medium text-ink-muted">
                        {labels.keyFixes[flagship.slug]}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">{flagship.stackSummary}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                      <Link
                        href={`/work/${flagship.slug}`}
                        className="group/link inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                      >
                        <span>{labels.readCaseStudy}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform duration-150 ease-out-expo group-hover/link:translate-x-0.5"
                        />
                      </Link>
                      {toSafeHref(flagship.repoUrl) !== null ? (
                        <a
                          href={toSafeHref(flagship.repoUrl) ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-8 items-center gap-1 font-mono text-xs text-ink-muted hover:text-ink"
                        >
                          <span>{labels.sourceRepo}</span>
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </DraftReveal>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                {labels.galleryLabel}
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {galleryPair.map((project, idx) => (
                  <DraftReveal key={project.slug} delay={idx * 0.05} className="flex">
                    <StandardProjectCard project={project} labels={labels} />
                  </DraftReveal>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-1 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  {labels.evolutionLabel}
                </p>
                <p className="font-mono text-xs text-ink-muted">{labels.evolutionSubtitle}</p>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {evolutionPair.map((project, idx) => (
                  <DraftReveal key={project.slug} delay={idx * 0.05} className="flex">
                    <StandardProjectCard
                      project={project}
                      labels={labels}
                      darkVariant={idx === 0}
                    />
                  </DraftReveal>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project, idx) => (
              <DraftReveal key={project.slug} delay={idx * 0.04} className="flex">
                <StandardProjectCard project={project} labels={labels} />
              </DraftReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export { WorkCardGrid };
