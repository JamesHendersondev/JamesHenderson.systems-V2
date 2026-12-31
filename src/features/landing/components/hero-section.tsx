import { ArrowDown, ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CaliperLine, DraftReveal } from "@/components/ui/draft-reveal";
import { siteConfig } from "@/config/site";

export interface HeroLabels {
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly contactCta: string;
  readonly portraitAlt: string;
  readonly portraitName: string;
  readonly portraitLocation: string;
  readonly availability: string;
  readonly scrollHint: string;
}

interface HeroSectionProps {
  readonly labels: HeroLabels;
}

const CornerTick = ({ className }: { readonly className: string }) => (
  <span aria-hidden="true" className={`pointer-events-none absolute h-2 w-2 ${className}`} />
);

const HeroSection = ({ labels }: HeroSectionProps) => (
  <section
    aria-labelledby="hero-heading"
    className="relative flex min-h-[calc(100svh-76px)] flex-col justify-between overflow-x-clip py-10 sm:py-12 lg:py-14"
  >
    <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 sm:px-8 lg:px-16">
      <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:gap-14">
        <div className="min-w-0 space-y-6 lg:space-y-7">
          <DraftReveal immediate distance={8}>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              {labels.eyebrow}
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.05} distance={10}>
            <h1
              id="hero-heading"
              className="wrap-break-word text-[clamp(2rem,6.4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.038em] text-balance text-ink md:text-[clamp(2.1rem,3.9vw,3.25rem)] lg:text-[clamp(2.85rem,4.5vw,4.25rem)]"
            >
              {labels.headline}
            </h1>
          </DraftReveal>

          <DraftReveal immediate delay={0.1} distance={10}>
            <p className="max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.1875rem)] leading-[1.58] text-pretty text-ink-body">
              {labels.summary}
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.15} distance={10}>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <Button asChild size="lg" variant="primary">
                <a
                  href={siteConfig.links.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="James_Henderson_Resume.pdf"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>{labels.primaryCta}</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#work">{labels.secondaryCta}</a>
              </Button>
              <a
                href="#inquiry"
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-signal-text transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span>{labels.contactCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 ease-draft group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </DraftReveal>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-85 md:mx-0 md:ml-auto md:max-w-90 lg:max-w-115">
          <CaliperLine
            origin="right"
            className="pointer-events-none absolute -top-px right-full hidden h-px w-[18vw] bg-rule/75 lg:block"
          />
          <CaliperLine
            origin="left"
            className="pointer-events-none absolute -top-px left-full hidden h-px w-[12vw] bg-rule/75 lg:block"
          />
          <CaliperLine
            origin="right"
            delay={0.16}
            className="pointer-events-none absolute -bottom-px right-full hidden h-px w-[18vw] bg-rule/75 lg:block"
          />
          <CaliperLine
            origin="left"
            delay={0.16}
            className="pointer-events-none absolute -bottom-px left-full hidden h-px w-[12vw] bg-rule/75 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -left-px hidden h-6 w-px bg-rule/75 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -right-px hidden h-6 w-px bg-rule/75 lg:block"
          />

          <figure className="relative rounded-xs border border-rule bg-surface p-2.5 sm:p-3">
            <CornerTick className="-top-px -left-px border-t-2 border-l-2 border-ink/70" />
            <CornerTick className="-top-px -right-px border-t-2 border-r-2 border-ink/70" />
            <CornerTick className="-bottom-px -left-px border-b-2 border-l-2 border-ink/70" />
            <CornerTick className="-bottom-px -right-px border-b-2 border-r-2 border-ink/70" />

            <div className="relative rounded-xs border border-rule-subtle bg-canvas-subtle pb-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 z-10 h-1.5 w-1.5 bg-ink"
              />
              <div className="relative -mb-1.5 aspect-4/5 overflow-hidden rounded-xs">
                <Image
                  src="/images/james.webp"
                  alt={labels.portraitAlt}
                  width={800}
                  height={1000}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 767px) 340px, (max-width: 1023px) 360px, 460px"
                  className="h-full w-full origin-[50%_22%] scale-[1.05] object-cover object-top"
                />
              </div>
            </div>

            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-0.5 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-2 text-ink">
                <span aria-hidden="true" className="inline-block h-0.5 w-4 bg-signal" />
                <span>{labels.portraitName}</span>
              </span>
              <span className="tabular-nums">{labels.portraitLocation}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>

    <div className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-3 border-t border-rule-subtle px-5 pt-4 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-16">
      <span>{labels.availability}</span>
      <a
        href="#work"
        className="group inline-flex min-h-7 items-center gap-1.5 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
      >
        <span>{labels.scrollHint}</span>
        <ArrowDown
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-150 ease-draft group-hover:translate-y-0.5"
        />
      </a>
    </div>
  </section>
);

export { HeroSection };
