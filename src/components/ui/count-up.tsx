"use client";

import { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface CountUpProps {
  readonly to: number;
  readonly className?: string;
  readonly duration?: number;
}

const CountUp = ({ to, className, duration = 0.85 }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (el === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const counter = { value: 0 };
      gsap.to(counter, {
        value: to,
        duration,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = String(Math.round(counter.value));
        },
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [duration, to]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`.trim()}>
      {to}
    </span>
  );
};

export { CountUp };
