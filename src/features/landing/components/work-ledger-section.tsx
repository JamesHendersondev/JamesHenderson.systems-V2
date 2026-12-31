import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { SectionIndex } from "@/components/ui/section-index";
import { featuredProjects } from "@/config/projects";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";
import type { CaseStudySlug } from "@/server/contracts";

export interface WorkLedgerLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly viewAll: string;
  readonly colNumber: string;
  readonly colProject: string;
  readonly colStack: string;
  readonly colTests: string;
  readonly colOpen: string;
  readonly openRowAriaPrefix: string;
  readonly footerNote: string;
  readonly githubLabel: string;
  readonly descriptions: Readonly<Record<CaseStudySlug, string>>;
  readonly keyFixes: Readonly<Record<CaseStudySlug, string>>;
}

interface WorkLedgerSectionProps {
  readonly labels: WorkLedgerLabels;
  readonly githubUrl: string;
}

const WorkLedgerSection = ({ labels, githubUrl }: WorkLedgerSectionProps) => {
  const safeGithubUrl = toSafeHref(githubUrl);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-20 overflow-x-clip py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <DraftReveal>
          <SectionIndex
            index={labels.index}
            label={labels.eyebrow}
            heading={labels.title}
            headingId="selected-work-heading"
            aside={
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-body transition-colors hover:text-signal-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span>{labels.viewAll}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                />
              </Link>
            }
          />
        </DraftReveal>

        <DraftReveal delay={0.06} className="mt-10 md:mt-12">
          <div
            aria-hidden="true"
            className="hidden border-b border-rule pb-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[36px_minmax(0,1.55fr)_minmax(0,1.15fr)_minmax(0,0.8fr)_28px] md:gap-5 lg:grid-cols-[52px_minmax(0,1.45fr)_minmax(0,1.3fr)_minmax(0,0.85fr)_40px] lg:gap-4"
          >
            <span>{labels.colNumber}</span>
            <span>{labels.colProject}</span>
            <span>{labels.colStack}</span>
            <span>{labels.colTests}</span>
            <span className="text-right">{labels.colOpen}</span>
          </div>

          <ul className="border-y border-rule md:border-t-0">
            {featuredProjects.map((project) => (
              <li key={project.slug} className="border-b border-rule last:border-b-0">
                <Link
                  href={`/work/${project.slug}`}
                  className="group relative grid grid-cols-1 gap-2 px-3 py-5 transition-colors duration-150 ease-draft before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-transparent before:transition-colors hover:bg-canvas-subtle hover:before:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:grid-cols-[36px_minmax(0,1.55fr)_minmax(0,1.15fr)_minmax(0,0.8fr)_28px] md:items-center md:gap-5 md:px-4 md:py-6 lg:grid-cols-[52px_minmax(0,1.45fr)_minmax(0,1.3fr)_minmax(0,0.85fr)_40px] lg:gap-4"
                >
                  <div className="flex items-center justify-between md:block">
                    <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                      {project.index}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text md:hidden"
                    />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <span className="block wrap-break-word text-base font-semibold tracking-tight text-ink">
                      <span className="sr-only">{labels.openRowAriaPrefix} </span>
                      {project.name}
                    </span>
                    <p className="text-sm leading-snug text-ink-body">
                      {labels.descriptions[project.slug]}
                    </p>
                    <p className="border-l-2 border-signal pl-2.5 text-xs font-medium text-ink-muted">
                      {labels.keyFixes[project.slug]}
                    </p>
                  </div>

                  <span className="min-w-0 text-sm text-ink-body">{project.stackSummary}</span>

                  <span className="font-mono text-xs text-ink-muted tabular-nums md:whitespace-normal lg:whitespace-nowrap">
                    {project.testSummary}
                  </span>

                  <span className="hidden justify-end md:flex">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-col gap-2 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{labels.footerNote}</span>
            {safeGithubUrl !== null ? (
              <a
                href={safeGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                {labels.githubLabel} ↗
              </a>
            ) : null}
          </div>
        </DraftReveal>
      </div>
    </section>
  );
};

export { WorkLedgerSection };
