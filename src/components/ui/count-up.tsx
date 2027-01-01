"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface CountUpProps {
  readonly to: number;
  readonly className?: string;
  readonly duration?: number;
}

const CountUp = ({ to, className, duration = 0.9 }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = Boolean(useReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (el === null || !inView) {
      return;
    }
    if (prefersReduced) {
      el.textContent = String(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (latest) => {
        el.textContent = String(Math.round(latest));
      },
    });
    return () => {
      controls.stop();
    };
  }, [duration, inView, prefersReduced, to]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`.trim()}>
      {to}
    </span>
  );
};

export { CountUp };
