"use client";

import { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export interface MilestoneItem {
  readonly key: string;
  readonly period: string;
  readonly title: string;
  readonly body: string;
}

interface AboutTimelineProps {
  readonly heading: string;
  readonly items: readonly MilestoneItem[];
}

export const AboutTimeline = ({ heading, items }: AboutTimelineProps) => {
  const listRef = useRef<HTMLOListElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const rail = railRef.current;
    if (list === null || rail === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    const syncNodes = (progress: number) => {
      const nodes = list.querySelectorAll<HTMLElement>("[data-milestone-node]");
      const count = Math.max(1, nodes.length - 1);
      nodes.forEach((node, idx) => {
        const threshold = idx / count - 0.04;
        node.dataset.reached = progress >= threshold ? "true" : "false";
      });
    };

    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        full: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduce = Boolean(context.conditions?.reduce);

        if (reduce) {
          gsap.set(rail, { scaleY: 1 });
          syncNodes(1);
          return;
        }

        syncNodes(0);

        gsap.fromTo(
          rail,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 80%",
              end: "bottom 65%",
              scrub: 0.35,
              onUpdate: (self) => syncNodes(self.progress),
            },
          },
        );

        gsap.from(list.querySelectorAll("[data-milestone-item]"), {
          opacity: 0,
          y: 16,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: list,
            start: "top 88%",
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
    <div className="border-t border-rule pt-10">
      <h2 className="text-2xl font-medium tracking-tight text-ink">{heading}</h2>
      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-2 left-0 w-px bg-rule"
        >
          <div
            ref={railRef}
            className="h-full w-full origin-top bg-signal will-change-transform"
            style={{ transform: "scaleY(0)" }}
          />
        </div>

        <ol ref={listRef} className="space-y-9 pl-6">
          {items.map((item, idx) => (
            <li key={item.key} data-milestone-item className="relative space-y-1.5">
              <span
                aria-hidden="true"
                data-milestone-node
                data-reached={idx === 0 ? "true" : "false"}
                className="absolute top-1.5 -left-7.25 h-2.5 w-2.5 rounded-full border transition-colors duration-200 data-[reached=true]:border-signal data-[reached=true]:bg-signal"
              />
              <p className="font-mono text-xs text-ink-muted tabular-nums">{item.period}</p>
              <h3 className="text-lg font-medium text-ink">{item.title}</h3>
              <p className="max-w-[65ch] text-sm leading-[1.68] text-ink-body">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
