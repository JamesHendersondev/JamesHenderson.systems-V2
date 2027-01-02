"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AuthGateSvg } from "@/components/schematics/auth-gate-svg";
import { OutboxRelaySvg } from "@/components/schematics/outbox-relay-svg";
import { AsciiHorizon } from "@/components/ui/ascii-horizon";
import { LiveEdgeDiagnostics } from "@/components/ui/live-edge-diagnostics";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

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
}

interface ArchitecturePairProps {
  readonly labels: ArchitecturePairLabels;
}

const ArchitecturePair = ({ labels }: ArchitecturePairProps) => {
  const [activeCard, setActiveCard] = useState<"fig01" | "fig02">("fig01");
  const [fig01Mode, setFig01Mode] = useState<"normal" | "failure">("normal");
  const [fig02Mode, setFig02Mode] = useState<"normal" | "failure">("normal");

  const gridRef = useRef<HTMLDivElement | null>(null);
  const fig01Ref = useRef<HTMLElement | null>(null);
  const fig02Ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (grid === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(grid.querySelectorAll("[data-arch-card]"), {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 86%",
          once: true,
        },
      });

      gsap.fromTo(
        grid.querySelectorAll(".schematic-wire"),
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          duration: 0.85,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "strokeDasharray,strokeDashoffset",
          scrollTrigger: {
            trigger: grid,
            start: "top 82%",
            once: true,
          },
        },
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  const replayWires = (cardEl: HTMLElement | null) => {
    if (cardEl === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    ensureGsapPlugins();
    const wires = cardEl.querySelectorAll(".schematic-wire");
    gsap.fromTo(
      wires,
      { drawSVG: "0%" },
      {
        drawSVG: "100%",
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "strokeDasharray,strokeDashoffset",
      },
    );
  };

  const toggleFig01Mode = () => {
    setActiveCard("fig01");
    setFig01Mode((prev) => (prev === "normal" ? "failure" : "normal"));
    window.requestAnimationFrame(() => replayWires(fig01Ref.current));
  };

  const toggleFig02Mode = () => {
    setActiveCard("fig02");
    setFig02Mode((prev) => (prev === "normal" ? "failure" : "normal"));
    window.requestAnimationFrame(() => replayWires(fig02Ref.current));
  };

  return (
    <section
      aria-labelledby="architecture-heading"
      className="surface-dark relative overflow-hidden bg-canvas py-20 text-ink md:py-28"
    >
      <AsciiHorizon />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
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

        <div ref={gridRef} className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2">
          <article
            ref={fig01Ref}
            data-arch-card
            onMouseEnter={() => setActiveCard("fig01")}
            className={cn(
              "glass-card flex flex-col rounded-2xl bg-band-dark/75 p-6 backdrop-blur-md transition-colors duration-200 hover:border-white/25 sm:p-8",
              activeCard === "fig01" ? "border-white/25!" : "",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                {labels.fig01Label}
              </p>
              <button
                type="button"
                aria-pressed={fig01Mode === "failure"}
                onClick={toggleFig01Mode}
                className={cn(
                  "pressable shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                  fig01Mode === "failure"
                    ? "border-error/60 bg-error-tint text-error"
                    : "border-rule text-ink-body hover:text-ink",
                )}
              >
                {fig01Mode === "failure" ? "Normal flow" : "Simulate crash"}
              </button>
            </div>
            <div className="my-7 rounded-xl border border-rule bg-[#06090f]/80 p-4">
              <OutboxRelaySvg
                title={labels.fig01SvgTitle}
                description={labels.fig01SvgDesc}
                mode={fig01Mode}
              />
            </div>
            <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{labels.fig01Title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{labels.fig01Body}</p>
            <p
              className={cn(
                "mt-4 rounded-lg border px-3 py-2 font-mono text-xs transition-colors",
                fig01Mode === "failure"
                  ? "border-verified/40 bg-verified-tint text-verified"
                  : "border-rule bg-white/2 text-ink-muted",
              )}
            >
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
            ref={fig02Ref}
            data-arch-card
            onMouseEnter={() => setActiveCard("fig02")}
            className={cn(
              "glass-card flex flex-col rounded-2xl bg-band-dark/75 p-6 backdrop-blur-md transition-colors duration-200 hover:border-white/25 sm:p-8",
              activeCard === "fig02" ? "border-white/25!" : "",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                {labels.fig02Label}
              </p>
              <button
                type="button"
                aria-pressed={fig02Mode === "failure"}
                onClick={toggleFig02Mode}
                className={cn(
                  "pressable shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                  fig02Mode === "failure"
                    ? "border-error/60 bg-error-tint text-error"
                    : "border-rule text-ink-body hover:text-ink",
                )}
              >
                {fig02Mode === "failure" ? "Normal flow" : "Simulate bad HMAC"}
              </button>
            </div>
            <div className="my-7 rounded-xl border border-rule bg-[#06090f]/80 p-4">
              <AuthGateSvg
                title={labels.fig02SvgTitle}
                description={labels.fig02SvgDesc}
                mode={fig02Mode}
              />
            </div>
            <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{labels.fig02Title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{labels.fig02Body}</p>
            <p
              className={cn(
                "mt-4 rounded-lg border px-3 py-2 font-mono text-xs transition-colors",
                fig02Mode === "failure"
                  ? "border-error/45 bg-error-tint text-error"
                  : "border-rule bg-white/2 text-ink-muted",
              )}
            >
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

        <div className="mt-8">
          <LiveEdgeDiagnostics />
        </div>
      </div>
    </section>
  );
};

export { ArchitecturePair };
