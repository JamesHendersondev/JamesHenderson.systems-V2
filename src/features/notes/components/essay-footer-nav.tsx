import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

interface EssayFooterNavProps {
  readonly relatedLabel?: string;
  readonly relatedTitle?: string;
  readonly relatedSlug?: string;
  readonly backLabel: string;
  readonly ctaPrompt: string;
  readonly ctaLink: string;
}

const EssayFooterNav = ({
  relatedLabel,
  relatedTitle,
  relatedSlug,
  backLabel,
  ctaPrompt,
  ctaLink,
}: EssayFooterNavProps) => {
  const hasRelated =
    relatedSlug !== undefined && relatedTitle !== undefined && relatedLabel !== undefined;

  return (
    <section data-print-hide="true" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-5xl space-y-6 px-5 sm:px-8 lg:px-12">
        <div
          className={
            hasRelated
              ? "grid grid-cols-1 rounded-sm border border-rule bg-surface sm:grid-cols-2"
              : "rounded-sm border border-rule bg-surface"
          }
        >
          <Link
            href="/notes"
            className={
              hasRelated
                ? "group flex flex-col gap-1 border-b border-rule p-5 transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:border-r sm:border-b-0"
                : "group flex flex-col gap-1 p-5 transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            }
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <ArrowLeft
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:-translate-x-0.5"
              />
              <span>{backLabel}</span>
            </span>
          </Link>

          {hasRelated ? (
            <Link
              href={`/work/${relatedSlug}`}
              className="group flex flex-col items-end gap-1 p-5 text-right transition-colors duration-150 ease-draft hover:bg-canvas-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <span>{relatedLabel}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                />
              </span>
              <span className="text-sm font-semibold text-ink">{relatedTitle}</span>
            </Link>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-rule-subtle pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-body">{ctaPrompt}</p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 font-medium text-signal-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            <span>{ctaLink}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export { EssayFooterNav };
