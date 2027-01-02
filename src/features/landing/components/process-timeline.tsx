"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export interface ProcessStepItem {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  readonly active: boolean;
}

export interface ProcessTimelineLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly cta: string;
  readonly steps: readonly ProcessStepItem[];
}

interface ProcessTimelineProps {
  readonly labels: ProcessTimelineLabels;
}

const ProcessTimeline = ({ labels }: ProcessTimelineProps) => {
  const listRef = useRef<HTMLOListElement | null>(null);
  const railXRef = useRef<HTMLDivElement | null>(null);
  const railYRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const railX = railXRef.current;
    const railY = railYRef.current;
    if (list === null || railX === null || railY === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    const syncNodes = (progress: number) => {
      const nodes = list.querySelectorAll<HTMLElement>("[data-step-node]");
      const denom = Math.max(1, nodes.length - 1);
      nodes.forEach((node, idx) => {
        const threshold = idx / denom - 0.05;
        node.dataset.reached = progress >= threshold ? "true" : "false";
      });
    };

    mm.add(
      {
        isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);
        const reduce = Boolean(context.conditions?.reduce);

        if (reduce) {
          gsap.set(railX, { scaleX: 1 });
          gsap.set(railY, { scaleY: 1 });
          syncNodes(1);
          return;
        }

        const activeRail = isDesktop ? railX : railY;
        syncNodes(0);

        gsap.fromTo(activeRail, isDesktop ? { scaleX: 0.06 } : { scaleY: 0.06 }, {
          ...(isDesktop ? { scaleX: 1 } : { scaleY: 1 }),
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 78%",
            end: "bottom 58%",
            scrub: 0.35,
            onUpdate: (self) => syncNodes(self.progress),
          },
        });

        gsap.from(list.querySelectorAll("[data-step-item]"), {
          opacity: 0,
          y: 14,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: list,
            start: "top 86%",
            once: true,
          },
        });
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-16 pt-20 pb-12 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.index} · {labels.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
            >
              {labels.title}
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink-body">
              {labels.subtitle}
            </p>
          </div>
          <Link
            href="/process"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-text hover:underline"
          >
            <span>{labels.cta}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <ol
          ref={listRef}
          className="relative mt-12 grid grid-cols-1 gap-8 pl-6 md:grid-cols-4 md:gap-8 md:pt-8 md:pl-0"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 hidden h-px w-full bg-rule md:block"
          >
            <div
              ref={railXRef}
              className="h-full w-full origin-left bg-signal will-change-transform"
              style={{ transform: "scaleX(0.25)" }}
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-full w-px bg-rule md:hidden"
          >
            <div
              ref={railYRef}
              className="h-full w-full origin-top bg-signal will-change-transform"
              style={{ transform: "scaleY(0.25)" }}
            />
          </div>

          {labels.steps.map((step, idx) => (
            <li key={step.num} data-step-item className="relative space-y-2">
              <span
                aria-hidden="true"
                data-step-node
                data-reached={idx === 0 || step.active ? "true" : "false"}
                className="absolute top-1.5 -left-7.25 h-2.5 w-2.5 rounded-full border bg-canvas transition-colors duration-200 data-[reached=true]:border-signal md:-top-9.25 md:left-0"
              />
              <p className="font-mono text-xs text-ink-muted tabular-nums">{step.num}</p>
              <h3 className="text-lg font-medium tracking-[-0.015em] text-ink">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ink-body">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export { ProcessTimeline };
