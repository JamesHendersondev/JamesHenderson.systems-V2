import { ArrowLeft } from "lucide-react";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { PrintSpecButton } from "@/features/work/components/print-spec-button";
import { Link } from "@/i18n/navigation";

interface MonographHeaderProps {
  readonly backLabel: string;
  readonly printLabel: string;
  readonly seriesLabel: string;
  readonly title: string;
  readonly summary?: string;
  readonly publishedAt: string;
  readonly readTimeLabel: string;
}

const MonographHeader = ({
  backLabel,
  printLabel,
  seriesLabel,
  title,
  summary,
  publishedAt,
  readTimeLabel,
}: MonographHeaderProps) => (
  <>
    <ReadingProgress />
    <header className="pt-12 pb-8 sm:pt-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div
          data-print-hide="true"
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/notes"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span>{backLabel}</span>
          </Link>
          <PrintSpecButton label={printLabel} />
        </div>

        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
          {seriesLabel}
        </p>
        <h1 className="mt-3 max-w-[24ch] font-serif text-[clamp(2rem,4.5vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.02em] text-balance text-ink">
          {title}
        </h1>
        {summary !== undefined && summary.trim() !== "" ? (
          <p className="mt-4 max-w-[60ch] font-sans text-base leading-relaxed text-ink-body sm:text-lg">
            {summary}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule pb-6 font-mono text-xs text-ink-muted tabular-nums">
          <time dateTime={publishedAt}>{publishedAt}</time>
          <span aria-hidden="true">·</span>
          <span>{readTimeLabel}</span>
        </div>
      </div>
    </header>
  </>
);

export { MonographHeader };
