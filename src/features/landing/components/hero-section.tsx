import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { BlurText } from "@/components/ui/blur-text";
import { Button } from "@/components/ui/button";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { DraftReveal } from "@/components/ui/draft-reveal";
import { Magnet } from "@/components/ui/magnet";
import { RotatingWords } from "@/components/ui/rotating-words";
import { SpecularButtonLink } from "@/components/ui/specular-button";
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

const HERO_ROTATING_WORDS = ["hold up.", "scale.", "fail closed.", "stay reliable."] as const;

export const HeroSection = ({ labels }: HeroSectionProps) => (
  <section
    aria-labelledby="hero-heading"
    className="relative flex min-h-[calc(100svh-56px)] flex-col justify-between overflow-x-clip pt-10 pb-8 sm:pt-14 lg:pt-16"
  >
    <div aria-hidden="true" className="hero-dot-grid pointer-events-none absolute inset-0" />

    <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 sm:px-8 lg:px-12">
      <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="min-w-0 space-y-6 lg:space-y-7">
          <DraftReveal immediate delay={0} distance={6}>
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface/80 px-3 py-1 font-mono text-[11px] font-medium text-ink-body backdrop-blur-xs">
              <StatusBeacon variant="verified" pulse />
              <span>{labels.availability}</span>
            </p>
          </DraftReveal>

          <h1
            id="hero-heading"
            className="text-[clamp(1.8rem,4.9vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink md:text-[clamp(2.15rem,4.2vw,4.5rem)]"
          >
            <BlurText text={labels.headlineLead} delayOffset={0} />
            <span className="mt-1 block whitespace-nowrap text-ink-soft">
              built to <RotatingWords words={HERO_ROTATING_WORDS} />
            </span>
          </h1>

          <DraftReveal immediate delay={0.18} distance={8}>
            <p className="max-w-[52ch] text-base leading-[1.62] text-pretty text-ink-body sm:text-[1.0625rem]">
              {labels.summary}
            </p>
          </DraftReveal>

          <DraftReveal immediate delay={0.24} distance={8}>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <SpecularButtonLink href="#work" dataCursor="Scroll">
                <span>{labels.primaryCta}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </SpecularButtonLink>
              <Magnet strength={0.2} maxOffset={5}>
                <Button asChild size="lg" variant="outline">
                  <a
                    href={siteConfig.links.resumePdf}
                    data-cursor="PDF"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="James_Henderson_Resume.pdf"
                  >
                    <Download aria-hidden="true" className="h-4 w-4" />
                    <span>{labels.secondaryCta}</span>
                  </a>
                </Button>
              </Magnet>
            </div>
          </DraftReveal>
        </div>

        <DraftReveal immediate delay={0.08} distance={10}>
          <figure className="surface-elevated mx-auto w-full max-w-88 rounded-3xl border border-rule bg-surface/85 p-2.5 backdrop-blur-md md:mx-0 md:ml-auto lg:max-w-96">
            <div className="relative aspect-4/5 overflow-hidden rounded-[14px] border border-rule-subtle bg-canvas-subtle">
              <Image
                src="/images/james.webp"
                alt={labels.portraitAlt}
                width={800}
                height={1000}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 352px, (max-width: 1023px) 340px, 384px"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-band-dark/75 via-band-dark/30 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 pb-3 font-mono text-[11px] text-white/95">
                <span>{labels.portraitName}</span>
                <ColomboClock className="text-white/85" />
              </figcaption>
            </div>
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
