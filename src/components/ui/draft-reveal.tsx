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

  if (prefersReducedMotion) {
    return (
      <m.div initial={false} animate={{ opacity: 1, y: 0 }} className={className}>
        {children}
      </m.div>
    );
  }

  if (immediate) {
    return (
      <m.div
        initial={{ opacity: 0, y: distance, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.42, delay, ease: DRAFT_EASE }}
        className={className}
      >
        {children}
      </m.div>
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

interface CaliperLineProps {
  readonly className?: string;
  readonly delay?: number;
  readonly origin?: "left" | "right";
}

const CaliperLine = ({ className, delay = 0.08, origin = "left" }: CaliperLineProps) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <m.span
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.65, delay, ease: DRAFT_EASE }
      }
      style={{ transformOrigin: origin }}
      className={className}
    />
  );
};

export { CaliperLine, DraftReveal };
