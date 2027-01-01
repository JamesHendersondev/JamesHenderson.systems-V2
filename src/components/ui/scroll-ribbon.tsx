"use client";

import {
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

interface ScrollRibbonProps {
  readonly items: readonly string[];
  readonly baseSpeed?: number;
}

const FADE_MASK = "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)";

const wrapRange = (min: number, max: number, value: number): number => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

const ScrollRibbon = ({ items, baseSpeed = 28 }: ScrollRibbonProps) => {
  const prefersReduced = Boolean(useReducedMotion());
  const copyRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef(false);
  const dirRef = useRef(1);
  const paceRef = useRef(1);
  const [copyWidth, setCopyWidth] = useState(0);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 320,
  });
  const speedBoost = useTransform(smoothVelocity, [0, 1200], [0, 2.2], {
    clamp: false,
  });

  useLayoutEffect(() => {
    const el = copyRef.current;
    if (el === null) {
      return;
    }
    const measure = () => setCopyWidth(el.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  const x = useTransform(baseX, (v) =>
    copyWidth === 0 ? "0px" : `${wrapRange(-copyWidth, 0, v)}px`,
  );

  useAnimationFrame((_t, delta) => {
    if (prefersReduced || copyWidth === 0) {
      return;
    }
    const dt = Math.min(delta, 64) / 1000;
    const targetPace = hoveredRef.current ? 0.15 : 1;
    paceRef.current += (targetPace - paceRef.current) * (1 - Math.exp(-delta / 160));
    const boost = speedBoost.get();
    if (boost < -0.05) {
      dirRef.current = -1;
    } else if (boost > 0.05) {
      dirRef.current = 1;
    }
    const move =
      dirRef.current * baseSpeed * dt * (1 + Math.min(2.2, Math.abs(boost))) * paceRef.current;
    baseX.set(baseX.get() - move);
  });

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
      aria-label="Core technologies"
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
      className="overflow-hidden border-y border-rule bg-canvas-subtle/40 py-4"
      style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
    >
      <m.div style={{ x }} className="flex w-max will-change-transform">
        {renderGroup(true)}
        {renderGroup(false)}
        {renderGroup(false)}
      </m.div>
    </section>
  );
};

export { ScrollRibbon };
