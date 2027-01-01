import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { StatusBeacon } from "@/components/ui/status-beacon";
import { siteConfig } from "@/config/site";

export interface HeroLabels {
  readonly availability: string;
  readonly headlineLead: string;
  readonly headlineAccent: string;
  readonly summary: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly portraitAlt: string;
  readonly portraitName: string;
  readonly meta: readonly { readonly label: string; readonly value: string }[];
}

interface HeroSectionProps {
  readonly labels: HeroLabels;
}

const HeroSection = ({ labels }: HeroSectionProps) => (
  <section
    aria-labelledby="hero-heading"
    className="relative flex min-h-[calc(100svh-56px)] flex-col justify-between overflow-x-clip pt-10 pb-8 sm:pt-14 lg:pt-16"
  >
    <div aria-hidden="true" className="hero-dot-grid pointer-events-none absolute inset-0" />

    <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 sm:px-8 lg:px-12">
      <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="min-w-0 space-y-6 lg:space-y-7">
          <DraftReveal immediate distance={6}>
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface/80 px-3 py-1 font-mono text-[11px] font-medium text-ink-body backdrop-blur-xs">
              <StatusBeacon variant="verified" pulse />
              <span>{labels.availability}</span>
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.04} distance={8}>
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.4vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em] text-balance text-ink"
            >
              <span>{labels.headlineLead} </span>
              <span className="text-ink-soft">{labels.headlineAccent}</span>
            </h1>
          </DraftReveal>

          <DraftReveal immediate delay={0.08} distance={8}>
            <p className="max-w-[52ch] text-base leading-[1.62] text-pretty text-ink-body sm:text-[1.0625rem]">
              {labels.summary}
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.12} distance={8}>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" variant="primary">
                <a href="#work">
                  <span>{labels.primaryCta}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a
                  href={siteConfig.links.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="James_Henderson_Resume.pdf"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>{labels.secondaryCta}</span>
                </a>
              </Button>
            </div>
          </DraftReveal>
        </div>

        <DraftReveal immediate delay={0.08} distance={10}>
          <figure className="surface-elevated relative mx-auto aspect-4/5 w-full max-w-88 overflow-hidden rounded-2xl bg-canvas-subtle md:mx-0 md:ml-auto lg:max-w-100">
            <Image
              src="/images/james.webp"
              alt={labels.portraitAlt}
              width={800}
              height={1000}
              preload
              fetchPriority="high"
              sizes="(max-width: 767px) 352px, (max-width: 1023px) 340px, 400px"
              className="h-full w-full object-cover object-top"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-linear-to-t from-[#080c14]/82 via-[#080c14]/45 to-transparent px-4 pt-12 pb-3.5 font-mono text-[11px] text-white/90">
              <span>{labels.portraitName}</span>
              <ColomboClock className="text-white/80" />
            </figcaption>
          </figure>
        </DraftReveal>
      </div>
    </div>

    <div className="relative mx-auto mt-12 w-full max-w-7xl px-5 sm:px-8 lg:px-12">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-6 sm:grid-cols-4">
        {labels.meta.map((item) => (
          <div key={item.label} className="space-y-1">
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
              {item.label}
            </dt>
            <dd className="text-sm font-medium text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export { HeroSection };
