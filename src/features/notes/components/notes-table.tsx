import { ArrowUpRight, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { Link } from "@/i18n/navigation";

export interface NotesTableRow {
  readonly id: string;
  readonly slug: string;
  readonly publishedAt: string;
  readonly title: string;
  readonly summary: string;
  readonly topicLabel: string;
  readonly readTimeLabel: string;
}

interface NotesTableProps {
  readonly rows: readonly NotesTableRow[];
  readonly dbErrorMessage?: string;
  readonly cols: {
    readonly date: string;
    readonly id: string;
    readonly title: string;
    readonly topic: string;
    readonly readTime: string;
  };
  readonly empty: {
    readonly alt: string;
    readonly title: string;
    readonly body: string;
    readonly resetLabel: string;
  };
}

const NotesTable = ({ rows, dbErrorMessage, cols, empty }: NotesTableProps) => (
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
      {dbErrorMessage !== undefined ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2 rounded-sm border border-error/40 bg-error-tint p-4 text-sm text-error"
        >
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{dbErrorMessage}</span>
        </div>
      ) : null}

      <DraftReveal>
        {rows.length === 0 ? (
          <div className="flex flex-col items-center rounded-sm border border-rule bg-surface px-6 py-12 text-center">
            <div className="mb-6 aspect-4/3 w-56 overflow-hidden rounded-xs border border-rule bg-canvas-subtle">
              <Image
                src="/images/plates/empty-state-blueprint.webp"
                alt={empty.alt}
                width={1152}
                height={864}
                sizes="224px"
                className="h-full w-full object-cover"
              />
            </div>
            <h2 className="text-lg font-semibold text-ink">{empty.title}</h2>
            <p className="mt-1.5 max-w-md text-sm text-ink-body">{empty.body}</p>
            <Button asChild size="sm" variant="outline" className="mt-5">
              <Link href="/notes">{empty.resetLabel}</Link>
            </Button>
          </div>
        ) : (
          <div>
            <div
              aria-hidden="true"
              className="hidden border-b border-rule pb-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted md:grid md:grid-cols-[104px_44px_minmax(0,1fr)_150px_72px_28px] md:gap-4"
            >
              <span>{cols.date}</span>
              <span>{cols.id}</span>
              <span>{cols.title}</span>
              <span>{cols.topic}</span>
              <span className="text-right">{cols.readTime}</span>
              <span />
            </div>

            <StaggerReveal
              as="ul"
              stagger={0.05}
              distance={10}
              className="border-y border-rule md:border-t-0"
            >
              {rows.map((row) => (
                <li key={row.slug} className="border-b border-rule">
                  <Link
                    href={`/notes/${row.slug}`}
                    className="group relative grid grid-cols-1 gap-2 px-3 py-5 transition-colors duration-150 ease-draft before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-transparent before:transition-colors hover:bg-canvas-subtle hover:before:bg-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:grid-cols-[104px_44px_minmax(0,1fr)_150px_72px_28px] md:items-center md:gap-4 md:px-4"
                  >
                    <div className="flex items-center justify-between gap-3 md:contents">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {row.publishedAt}
                      </span>
                      <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                        {row.id}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="text-base font-semibold tracking-tight text-ink">{row.title}</p>
                      <p className="mt-1 text-sm text-ink-body md:line-clamp-1">{row.summary}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 md:contents">
                      <span className="font-mono text-xs text-ink-muted">{row.topicLabel}</span>
                      <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums md:text-right">
                        {row.readTimeLabel}
                      </span>
                    </div>

                    <span className="hidden justify-end md:flex">
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-ink-muted transition-transform duration-150 ease-draft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </StaggerReveal>
          </div>
        )}
      </DraftReveal>
    </div>
  </section>
);

export { NotesTable };
