"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface TiltPortraitProps {
  readonly children: ReactNode;
  readonly className?: string;
}

const TiltPortrait = ({ children, className }: TiltPortraitProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (root === null) {
      return;
    }
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || prefersReduced) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const write = () => {
      root.style.setProperty("--tp-rx", `${(currentY * 4.5).toFixed(3)}deg`);
      root.style.setProperty("--tp-ry", `${(-currentX * 4.5).toFixed(3)}deg`);
      root.style.setProperty("--tp-px", `${(currentX * 6).toFixed(2)}px`);
      root.style.setProperty("--tp-py", `${(currentY * 6).toFixed(2)}px`);
    };

    const tick = () => {
      raf = 0;
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      write();
      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (raf === 0) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const rect = root.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      wake();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      wake();
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("perspective-[1000px]", className)}>
      <div
        className="transition-transform duration-75 will-change-transform"
        style={{
          transform: "rotateX(var(--tp-rx, 0deg)) rotateY(var(--tp-ry, 0deg))",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export { TiltPortrait };
