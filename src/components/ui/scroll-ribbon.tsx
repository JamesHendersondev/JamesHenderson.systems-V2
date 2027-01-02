"use client";

import { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/gsap";

interface ScrollRibbonProps {
  readonly items: readonly string[];
  readonly baseSpeed?: number;
}

const FADE_MASK = "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)";

const ScrollRibbon = ({ items, baseSpeed = 28 }: ScrollRibbonProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const copy = copyRef.current;
    if (section === null || track === null || copy === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let x = 0;
      let copyWidth = copy.offsetWidth;
      let dir = 1;
      let velocityBoost = 0;
      let pace = 1;
      let hovered = false;

      const resizeObserver = new ResizeObserver(() => {
        copyWidth = copy.offsetWidth;
      });
      resizeObserver.observe(copy);

      const onEnter = () => {
        hovered = true;
      };
      const onLeave = () => {
        hovered = false;
      };
      section.addEventListener("pointerenter", onEnter);
      section.addEventListener("pointerleave", onLeave);

      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (v < -80) {
            dir = -1;
          } else if (v > 80) {
            dir = 1;
          }
          velocityBoost = Math.min(2.6, Math.abs(v) / 600);
        },
      });

      const onTick = (_time: number, deltaMs: number) => {
        if (copyWidth === 0) {
          return;
        }
        const dt = Math.min(deltaMs, 64) / 1000;
        const targetPace = hovered ? 0.15 : 1;
        pace += (targetPace - pace) * (1 - Math.exp(-deltaMs / 160));
        velocityBoost *= Math.exp(-deltaMs / 240);
        x = gsap.utils.wrap(-copyWidth, 0, x - dir * baseSpeed * dt * (1 + velocityBoost) * pace);
        gsap.set(track, { x });
      };

      gsap.ticker.add(onTick);

      return () => {
        gsap.ticker.remove(onTick);
        st.kill();
        resizeObserver.disconnect();
        section.removeEventListener("pointerenter", onEnter);
        section.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => {
      mm.revert();
    };
  }, [baseSpeed]);

  const renderGroup = (isPrimary: boolean) => (
    <div
      ref={isPrimary ? copyRef : undefined}
      aria-hidden={isPrimary ? undefined : true}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((item) => (
        <span
          key={`${isPrimary ? "a" : "b"}-${item}`}
          translate="no"
          className="inline-flex items-center gap-8 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-muted whitespace-nowrap"
        >
          <span>{item}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-rule" />
        </span>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Core technologies"
      className="overflow-hidden border-y border-rule bg-canvas-subtle/40 py-4"
      style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderGroup(true)}
        {renderGroup(false)}
        {renderGroup(false)}
      </div>
    </section>
  );
};

export { ScrollRibbon };
