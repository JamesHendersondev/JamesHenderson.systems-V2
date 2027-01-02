"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface ElasticDividerProps {
  readonly className?: string;
  readonly weight?: number;
  readonly frequency?: number;
  readonly damping?: number;
  readonly sensitivity?: number;
  readonly maxAmplitude?: number;
}

const clampNum = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

export const ElasticDivider = ({
  className,
  weight = 1,
  frequency = 2.6,
  damping = 0.72,
  sensitivity = 1,
  maxAmplitude = 28,
}: ElasticDividerProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    if (container === null || svg === null || path === null) {
      return;
    }

    ensureGsapPlugins();

    const safeWeight = clampNum(weight, 0.5, 4);
    const safeFreq = clampNum(frequency, 0.5, 10);
    const safeDamp = clampNum(damping, 0.1, 4);
    const safeMax = Math.max(0, maxAmplitude);
    const ringDur = safeDamp * 4.5;
    const ringEase = `elastic.out(1, ${clampNum(1 / (safeFreq * ringDur), 0.05, 1).toFixed(3)})`;

    const bend = { x: 0, y: 0 };
    let width = 0;
    let midY = 0;
    let isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let liveTl: gsap.core.Timeline | null = null;
    let prevX: number | null = null;
    let prevY: number | null = null;
    let prevT = 0;
    let touchStart: number | null = null;
    let touchDone = false;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const draw = () => {
      path.setAttribute(
        "d",
        `M0,${midY} Q${bend.x.toFixed(2)},${(midY + bend.y * 2).toFixed(2)} ${width},${midY}`,
      );
    };

    const measure = () => {
      width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      midY = Math.round(height / 2) + (Math.round(safeWeight) % 2 ? 0.5 : 0);
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      bend.x = clampNum(bend.x || width / 2, width * 0.12, width * 0.88);
      draw();
    };

    const flick = (x: number, strength: number, direction: number) => {
      const at = clampNum(x, width * 0.12, width * 0.88);
      const amp = clampNum(strength * safeMax, 0, safeMax) * (direction < 0 ? -1 : 1);
      if (liveTl !== null) {
        liveTl.kill();
      }
      const tl = gsap.timeline({ onUpdate: draw });
      if (isReduced) {
        tl.to(bend, {
          x: at,
          y: amp * 0.35,
          duration: 0.09,
          ease: "sine.out",
        }).to(bend, {
          y: 0,
          duration: 0.5,
          ease: "expo.out",
        });
      } else {
        tl.to(bend, { x: at, y: amp, duration: 0.09, ease: "sine.out" }).to(bend, {
          y: 0,
          duration: ringDur,
          ease: ringEase,
        });
      }
      liveTl = tl;
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const t = event.timeStamp / 1000;
      if (prevY !== null && prevX !== null) {
        const dt = Math.max(t - prevT, 0.004);
        const speed = Math.hypot(x - prevX, y - prevY) / dt;
        const amp = clampNum(speed * 0.014 * sensitivity, 3, safeMax);
        const crossed = (prevY - midY) * (y - midY) < 0;
        if (crossed) {
          flick(x, amp / (safeMax || 1), y > prevY ? 1 : -1);
        } else if (
          event.pointerType === "touch" &&
          !touchDone &&
          touchStart !== null &&
          Math.abs(y - midY) < 24 &&
          Math.abs(x - touchStart) > 14
        ) {
          touchDone = true;
          flick(x, amp / (safeMax || 1), y > midY ? -1 : 1);
        }
      } else if (event.pointerType === "touch") {
        touchStart = x;
        touchDone = false;
      }
      prevX = x;
      prevY = y;
      prevT = t;
    };

    const onPointerEnd = () => {
      prevX = null;
      prevY = null;
      touchStart = null;
    };

    const ac = new AbortController();
    const opts = { signal: ac.signal };
    container.addEventListener("pointermove", onPointerMove, opts);
    container.addEventListener("pointerleave", onPointerEnd, opts);
    container.addEventListener("pointercancel", onPointerEnd, opts);
    container.addEventListener("pointerup", onPointerEnd, opts);

    const ro = new ResizeObserver(() => {
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (liveTl !== null) liveTl.kill();
        bend.y = 0;
        measure();
      }, 150);
    });
    ro.observe(container);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      isReduced = true;
      return () => {
        isReduced = false;
      };
    });

    path.setAttribute("stroke", "var(--color-rule)");
    path.setAttribute("stroke-width", String(safeWeight));
    measure();

    return () => {
      if (liveTl !== null) liveTl.kill();
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      ac.abort();
      ro.disconnect();
      mm.revert();
    };
  }, [damping, frequency, maxAmplitude, sensitivity, weight]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("relative h-14 w-full touch-pan-y select-none", className)}
    >
      <svg
        ref={svgRef}
        focusable="false"
        className="pointer-events-none absolute inset-0 block h-full w-full overflow-visible"
      >
        <title>Elastic section divider</title>
        <path ref={pathRef} fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};
