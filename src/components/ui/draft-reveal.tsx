"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const DRAFT_EASE = [0.23, 1, 0.32, 1] as const;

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
  distance = 10,
  immediate = false,
}: DraftRevealProps) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion || immediate) {
    return (
      <div
        className={
          immediate && !prefersReducedMotion
            ? `hero-word-settle ${className ?? ""}`.trim()
            : className
        }
        style={
          immediate && !prefersReducedMotion && delay > 0
            ? { animationDelay: `${delay}s` }
            : undefined
        }
      >
        {children}
      </div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.44, delay, ease: DRAFT_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
};

export { DraftReveal };
