"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface MagnetProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly strength?: number;
  readonly maxOffset?: number;
}

const clampOffset = (value: number, max: number): number => Math.min(max, Math.max(-max, value));

const Magnet = ({ children, className, strength = 0.22, maxOffset = 6 }: MagnetProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (el === null) {
      return;
    }
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) {
      return;
    }

    ensureGsapPlugins();
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      xTo(clampOffset(dx * strength, maxOffset));
      yTo(clampOffset(dy * strength, maxOffset));
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.45)" });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, [maxOffset, strength]);

  return (
    <div ref={wrapperRef} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </div>
  );
};

export { Magnet };
