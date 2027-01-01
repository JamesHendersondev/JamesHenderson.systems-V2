import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { PrintSpecButton } from "@/features/work/components/print-spec-button";
import { Link } from "@/i18n/navigation";
import { toSafeHref } from "@/lib/safe-href";

export interface DossierHeaderProps {
  readonly index: string;
  readonly backLabel: string;
  readonly printLabel: string;
  readonly title: string;
  readonly headline: string;
  readonly summary: string;
  readonly platePath: string;
  readonly plateAlt: string;
  readonly roleLabel: string;
  readonly roleValue: string;
  readonly typeLabel: string;
  readonly typeValue: string;
  readonly yearLabel: string;
  readonly yearValue: string;
  readonly stackLabel: string;
  readonly stackValue: string;
  readonly testsLabel: string;
  readonly testsValue: string;
  readonly repoLabel: string;
  readonly repoUrl: string;
  readonly liveLabel: string;
  readonly liveUrl: string | null;
  readonly statusLabel: string;
  readonly licenseLabel: string;
}

const DossierHeader = (props: DossierHeaderProps) => {
  const safeRepoUrl = toSafeHref(props.repoUrl);
  const safeLiveUrl = props.liveUrl !== null ? toSafeHref(props.liveUrl) : null;

  return (
    <>
      <ReadingProgress />
      <section className="overflow-x-clip pt-12 pb-10 sm:pt-14 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div
            data-print-hide="true"
            className="mb-8 flex flex-wrap items-center justify-between gap-4"
          >
            <Link
              href="/work"
              className="inline-flex min-h-8 items-center gap-1.5 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>{props.backLabel}</span>
            </Link>
            <PrintSpecButton label={props.printLabel} />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
            <DraftReveal immediate distance={8} className="min-w-0 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  translate="no"
                  className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums"
                >
                  {props.index} · {props.title}
                </p>
                <span className="rounded-full border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  {props.statusLabel}
                </span>
                <span className="rounded-full border border-rule bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  {props.licenseLabel}
                </span>
              </div>
              <h1 className="wrap-break-word text-[clamp(2rem,4.1vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.035em] text-balance text-ink">
                {props.headline}
              </h1>
              <p className="max-w-[58ch] text-base leading-[1.65] text-pretty text-ink-body">
                {props.summary}
              </p>
            </DraftReveal>

            <figure className="surface-elevated min-w-0 overflow-hidden rounded-2xl border border-rule bg-surface p-2">
              <div className="aspect-video overflow-hidden rounded-lg bg-canvas-subtle">
                <Image
                  src={props.platePath}
                  alt={props.plateAlt}
                  width={1344}
                  height={756}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 92vw, 520px"
                  className="plate-frame h-full w-full object-cover"
                />
              </div>
            </figure>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-rule py-6 text-xs sm:grid-cols-3 lg:grid-cols-6">
            <div className="min-w-0">
              <dt className="font-mono text-ink-muted">{props.roleLabel}</dt>
              <dd className="mt-1.5 font-medium text-ink">{props.roleValue}</dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-ink-muted">{props.typeLabel}</dt>
              <dd className="mt-1.5 font-medium text-ink">{props.typeValue}</dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-ink-muted">{props.yearLabel}</dt>
              <dd className="mt-1.5 font-mono font-medium text-ink tabular-nums">
                {props.yearValue}
              </dd>
            </div>
            <div className="min-w-0 sm:col-span-2 lg:col-span-1">
              <dt className="font-mono text-ink-muted">{props.stackLabel}</dt>
              <dd className="mt-1.5 wrap-break-word font-medium text-ink">{props.stackValue}</dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-ink-muted">{props.testsLabel}</dt>
              <dd className="mt-1.5 font-mono font-medium text-ink tabular-nums">
                {props.testsValue}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-ink-muted">{props.repoLabel}</dt>
              <dd className="mt-1.5 flex flex-col gap-1">
                {safeRepoUrl !== null ? (
                  <a
                    href={safeRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-6 items-center gap-1 font-medium text-signal-text hover:underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="text-ink-muted">—</span>
                )}
                {safeLiveUrl !== null ? (
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-6 items-center gap-1 font-medium text-ink-body hover:text-ink hover:underline"
                  >
                    <span>{props.liveLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : null}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
};

export { DossierHeader };
