"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface GooeyPreloaderProps {
  readonly minDuration?: number;
  readonly onComplete?: () => void;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const SIZES = [0.34, 0.26, 0.4, 0.22, 0.3];
const DISTS = [2.1, 1.7, 2.4, 1.9, 2.25];
const JITTERS = [0.2, -0.15, 0.1, -0.25, 0.05];

export const GooeyPreloader = ({ minDuration = 1.8, onComplete }: GooeyPreloaderProps) => {
  const filterId = useId().replace(/:/g, "-");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const blobGroupRef = useRef<SVGGElement | null>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const countRef = useRef<HTMLParagraphElement | null>(null);
  const [done, setDone] = useState(false);
  const [active, setActive] = useState(true);

  const runLoader = useCallback(() => {
    const container = containerRef.current;
    const blobGroup = blobGroupRef.current;
    const blurEl = blurRef.current;
    const countEl = countRef.current;
    if (!container || !blobGroup || !blurEl || !countEl) return;

    ensureGsapPlugins();
    setActive(true);
    setDone(false);

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const disc = Math.min(210, Math.max(120, w * 0.12));

    blobGroup.textContent = "";

    const centerCircle = document.createElementNS(SVG_NS, "circle");
    centerCircle.setAttribute("cx", String(w / 2));
    centerCircle.setAttribute("cy", String(h / 2));
    centerCircle.setAttribute("r", String(disc * 0.45));
    blobGroup.appendChild(centerCircle);

    const blobs = SIZES.map((size, i) => {
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("cx", String(w / 2));
      circle.setAttribute("cy", String(h / 2));
      circle.setAttribute("r", String(size * (disc / 2)));
      blobGroup.appendChild(circle);
      return {
        el: circle,
        angle: (i / SIZES.length) * Math.PI * 2 + (JITTERS[i] ?? 0) - Math.PI / 2,
        dist: (DISTS[i] ?? 2) * disc,
      };
    });

    const progress = { value: 0 };
    const radius = disc / 2;

    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        setActive(false);
        onComplete?.();
      },
    });

    tl.to(progress, {
      value: 1,
      duration: minDuration,
      ease: "power2.inOut",
      onUpdate: () => {
        const p = progress.value;
        const currentCount = Math.min(100, Math.round(p * 100));
        countEl.textContent = `${String(currentCount).padStart(2, "0")}%`;

        const s = p * p * (3 - 2 * p);
        centerCircle.setAttribute("r", String(radius * (0.45 + 0.55 * p)));

        blobs.forEach((b) => {
          const a = b.angle + p * 1.1;
          const d = b.dist * (1 - s);
          b.el.setAttribute("cx", String(w / 2 + Math.cos(a) * d));
          b.el.setAttribute("cy", String(h / 2 + Math.sin(a) * d));
        });

        const currentBlur = 14 * Math.sin(p * Math.PI);
        blurEl.setAttribute("stdDeviation", currentBlur.toFixed(2));
      },
    });

    tl.to(container, {
      opacity: 0,
      duration: 0.45,
      ease: "power2.out",
    });
  }, [minDuration, onComplete]);

  useEffect(() => {
    runLoader();
  }, [runLoader]);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden={!active}
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center bg-band-dark text-[#f4f6fa] select-none",
          done ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100",
        )}
      >
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <title>Gooey page preloader animation</title>
          <defs>
            <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0" />
              <feColorMatrix mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
            </filter>
          </defs>
          <g ref={blobGroupRef} filter={`url(#${filterId})`} className="fill-signal" />
        </svg>

        <p
          ref={countRef}
          aria-live="polite"
          className="relative z-10 font-mono text-4xl font-semibold tracking-tighter text-white tabular-nums sm:text-6xl"
        >
          00%
        </p>
      </div>

      {done ? (
        <button
          type="button"
          onClick={runLoader}
          title="Replay gooey preloader"
          className="pressable fixed right-5 bottom-20 z-40 inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface/90 px-3 py-1.5 font-mono text-xs text-ink shadow-md backdrop-blur-md hover:border-ink/40 sm:right-8"
        >
          <RotateCcw className="h-3.5 w-3.5 text-signal-text" aria-hidden="true" />
          <span>Replay Intro</span>
        </button>
      ) : null}
    </>
  );
};
