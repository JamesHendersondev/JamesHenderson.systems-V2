import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { featuredProjects } from "@/config/projects";
import { Link } from "@/i18n/navigation";
import type { CaseStudySlug } from "@/server/contracts";

export interface WorkLedgerLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly viewAll: string;
  readonly flagshipBadge: string;
  readonly openRowAriaPrefix: string;
  readonly descriptions: Readonly<Record<CaseStudySlug, string>>;
  readonly keyFixes: Readonly<Record<CaseStudySlug, string>>;
}

interface WorkLedgerSectionProps {
  readonly labels: WorkLedgerLabels;
}

const WorkLedgerSection = ({ labels }: WorkLedgerSectionProps) => {
  const flagship = featuredProjects[0];
  const sonderix = featuredProjects[1];
  const aiCommit = featuredProjects[2];
  const v1 = featuredProjects[3];
  const v2 = featuredProjects[4];

  const featuredPair = [sonderix, v2].filter((p) => p !== undefined);
  const compactRows = [aiCommit, v1].filter((p) => p !== undefined);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-16 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.index} · {labels.eyebrow}
            </p>
            <h2
              id="selected-work-heading"
              className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
            >
              {labels.title}
            </h2>
          </div>
          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-signal-text"
          >
            <span>{labels.viewAll}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-10 space-y-6">
          {flagship !== undefined ? (
            <DraftReveal>
              <SpotlightCard className="surface-dark card-lift overflow-hidden rounded-2xl border border-rule bg-canvas text-ink">
                <Link
                  href={`/work/${flagship.slug}`}
                  className="group relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
                >
                  <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:p-12">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-muted">
                        <span>{flagship.index}</span>
                        <span className="rounded-full border border-rule px-2.5 py-0.5 text-[11px] text-ink">
                          {labels.flagshipBadge}
                        </span>
                        <span className="tabular-nums">{flagship.testSummary}</span>
                      </div>
                      <h3
                        translate="no"
                        className="text-[clamp(1.6rem,2.8vw,2.35rem)] font-medium tracking-[-0.03em] text-ink"
                      >
                        {flagship.name}
                      </h3>
                      <p className="max-w-lg text-sm leading-relaxed text-ink-body sm:text-base">
                        {labels.descriptions[flagship.slug]}
                      </p>
                      <p className="border-l-2 border-signal pl-3 text-xs font-medium text-ink-muted">
                        {labels.keyFixes[flagship.slug]}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-rule pt-5">
                      <span className="truncate font-mono text-xs text-ink-muted">
                        {flagship.stackSummary}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-ink transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                      />
                    </div>
                  </div>

                  <div className="p-2 lg:p-3">
                    <div className="glare-surface relative aspect-video h-full overflow-hidden rounded-lg bg-[#0d1422]">
                      <Image
                        src={flagship.platePath}
                        alt={flagship.name}
                        width={1344}
                        height={756}
                        sizes="(max-width: 1023px) 92vw, 54vw"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </DraftReveal>
          ) : null}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredPair.map((project) => (
              <DraftReveal key={project.slug} className="flex">
                <Link
                  href={`/work/${project.slug}`}
                  className="surface-elevated card-lift group flex w-full flex-col overflow-hidden rounded-2xl border border-rule bg-surface p-2"
                >
                  <div className="glare-surface relative aspect-video overflow-hidden rounded-lg bg-canvas-subtle">
                    <Image
                      src={project.platePath}
                      alt={project.name}
                      width={1344}
                      height={756}
                      sizes="(max-width: 767px) 92vw, 46vw"
                      className="plate-frame h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted tabular-nums">
                      <span>{project.index}</span>
                      <span>{project.testSummary}</span>
                    </div>
                    <h3 translate="no" className="text-xl font-medium tracking-[-0.02em] text-ink">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-body">
                      {labels.descriptions[project.slug]}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-rule-subtle pt-4 font-mono text-xs text-ink-muted">
                      <span className="truncate">{project.stackSummary}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-ink transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                      />
                    </div>
                  </div>
                </Link>
              </DraftReveal>
            ))}
          </div>

          <ul className="border-t border-rule pt-2">
            {compactRows.map((project) => (
              <li key={project.slug} className="border-b border-rule">
                <Link
                  href={`/work/${project.slug}`}
                  className="group relative grid grid-cols-1 items-center gap-3 px-2 py-5 transition-colors duration-150 hover:bg-canvas-subtle/70 focus-visible:bg-canvas-subtle/70 md:grid-cols-[44px_minmax(0,1.25fr)_140px_minmax(0,1fr)_120px_28px] md:gap-5 md:px-4"
                >
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {project.index}
                  </span>
                  <div className="min-w-0">
                    <span className="sr-only">{labels.openRowAriaPrefix} </span>
                    <span translate="no" className="block text-base font-medium text-ink">
                      {project.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-ink-body md:line-clamp-1">
                      {labels.descriptions[project.slug]}
                    </span>
                  </div>
                  <div className="hidden aspect-video -translate-x-1 overflow-hidden rounded-md border border-rule bg-canvas-subtle opacity-0 transition-all duration-200 ease-out-expo group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 md:block">
                    <Image
                      src={project.platePath}
                      alt=""
                      width={280}
                      height={158}
                      aria-hidden="true"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="truncate font-mono text-xs text-ink-muted">
                    {project.stackSummary}
                  </span>
                  <span className="font-mono text-xs text-ink-muted tabular-nums md:text-right">
                    {project.testSummary}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 justify-self-end text-ink-muted transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text md:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export { WorkLedgerSection };
