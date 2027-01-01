"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { AuthGateSvg } from "@/components/schematics/auth-gate-svg";
import { OutboxRelaySvg } from "@/components/schematics/outbox-relay-svg";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export interface ArchitecturePairLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly titleLead: string;
  readonly titleAccent: string;
  readonly subtitle: string;
  readonly fig01Label: string;
  readonly fig01SvgTitle: string;
  readonly fig01SvgDesc: string;
  readonly fig01Title: string;
  readonly fig01Body: string;
  readonly fig01Rule: string;
  readonly fig01Link: string;
  readonly fig02Label: string;
  readonly fig02SvgTitle: string;
  readonly fig02SvgDesc: string;
  readonly fig02Title: string;
  readonly fig02Body: string;
  readonly fig02Rule: string;
  readonly fig02Link: string;
  readonly metricsNote: string;
}

interface ArchitecturePairProps {
  readonly labels: ArchitecturePairLabels;
}

const LcpGauge = () => {
  const circumference = 2 * Math.PI * 22;
  const offset = circumference * 0.24;
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="28" cy="28" r="22" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
      <circle
        cx="28"
        cy="28"
        r="22"
        stroke="var(--color-verified)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 28 28)"
      />
    </svg>
  );
};

const ArchitecturePair = ({ labels }: ArchitecturePairProps) => {
  const [activeCard, setActiveCard] = useState<"fig01" | "fig02">("fig01");

  return (
    <section
      aria-labelledby="architecture-heading"
      className="surface-dark bg-canvas py-20 text-ink md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="space-y-3">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
            {labels.index} · {labels.eyebrow}
          </p>
          <h2
            id="architecture-heading"
            className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-balance text-ink"
          >
            <span>{labels.titleLead} </span>
            <span className="text-ink-soft">{labels.titleAccent}</span>
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-ink-body">{labels.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2">
          <article
            onMouseEnter={() => setActiveCard("fig01")}
            className={cn(
              "glass-card flex flex-col rounded-2xl p-6 transition-colors duration-200 sm:p-8",
              activeCard === "fig01" ? "border-signal/40!" : "",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                {labels.fig01Label}
              </p>
              <button
                type="button"
                aria-pressed={activeCard === "fig01"}
                onClick={() => setActiveCard("fig01")}
                className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-ink-body hover:text-ink"
              >
                {activeCard === "fig01" ? "Active" : "Inspect"}
              </button>
            </div>
            <div className="my-7 rounded-xl border border-rule bg-[#06090f]/70 p-4">
              <OutboxRelaySvg title={labels.fig01SvgTitle} description={labels.fig01SvgDesc} />
            </div>
            <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{labels.fig01Title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{labels.fig01Body}</p>
            <p className="mt-4 rounded-lg border border-rule bg-white/2 px-3 py-2 font-mono text-xs text-ink-muted">
              {labels.fig01Rule}
            </p>
            <Link
              href="/work/sonderix-core"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-signal-text hover:underline"
            >
              <span>{labels.fig01Link}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
              />
            </Link>
          </article>

          <article
            onMouseEnter={() => setActiveCard("fig02")}
            className={cn(
              "glass-card flex flex-col rounded-2xl p-6 transition-colors duration-200 sm:p-8",
              activeCard === "fig02" ? "border-signal/40!" : "",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                {labels.fig02Label}
              </p>
              <button
                type="button"
                aria-pressed={activeCard === "fig02"}
                onClick={() => setActiveCard("fig02")}
                className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-ink-body hover:text-ink"
              >
                {activeCard === "fig02" ? "Active" : "Inspect"}
              </button>
            </div>
            <div className="my-7 rounded-xl border border-rule bg-[#06090f]/70 p-4">
              <AuthGateSvg title={labels.fig02SvgTitle} description={labels.fig02SvgDesc} />
            </div>
            <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{labels.fig02Title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{labels.fig02Body}</p>
            <p className="mt-4 rounded-lg border border-rule bg-white/2 px-3 py-2 font-mono text-xs text-ink-muted">
              {labels.fig02Rule}
            </p>
            <Link
              href="/work/axiom-auth"
              className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-signal-text hover:underline"
            >
              <span>{labels.fig02Link}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
              />
            </Link>
          </article>
        </div>

        <div className="glass-card mt-6 grid grid-cols-1 gap-4 rounded-2xl p-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          <div className="flex items-center gap-4 lg:pr-6">
            <LcpGauge />
            <div>
              <p className="font-mono text-2xl font-medium text-ink tabular-nums">752 ms</p>
              <p className="font-mono text-[11px] text-ink-muted">LCP · Staging V2</p>
            </div>
          </div>
          <div className="flex flex-col justify-center lg:px-6">
            <p className="font-mono text-2xl font-medium text-ink tabular-nums">96 ms</p>
            <p className="font-mono text-[11px] text-ink-muted">INP · 0.000 CLS</p>
          </div>
          <div className="flex flex-col justify-center lg:px-6">
            <p className="font-mono text-2xl font-medium text-verified tabular-nums">0</p>
            <p className="font-mono text-[11px] text-ink-muted">Severe axe issues · 18 routes</p>
          </div>
          <div className="flex flex-col justify-center lg:pl-6">
            <p className="font-mono text-2xl font-medium text-ink tabular-nums">56 · 30</p>
            <p className="font-mono text-[11px] text-ink-muted">Unit specs · E2E · 1 Worker</p>
          </div>
        </div>
        <p className="mt-3 font-mono text-[11px] text-ink-muted">{labels.metricsNote}</p>
      </div>
    </section>
  );
};

export { ArchitecturePair };
