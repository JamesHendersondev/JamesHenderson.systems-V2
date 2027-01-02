"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface DraftRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly distance?: number;
  readonly immediate?: boolean;
}

const DraftReveal = ({
  children,
  className,
  delay = 0,
  distance = 14,
  immediate = false,
}: DraftRevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (immediate || el === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el, {
        opacity: 0,
        y: distance,
        duration: 0.55,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [delay, distance, immediate]);

  if (immediate) {
    return (
      <div
        className={`hero-word-settle ${className ?? ""}`.trim()}
        style={delay > 0 ? { animationDelay: `${delay}s` } : undefined}
      >
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export { DraftReveal };
