"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

const DRAFT_EASE = [0.22, 1, 0.36, 1] as const;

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
  distance = 12,
  immediate = false,
}: DraftRevealProps) => {
  if (immediate) {
    return (
      <m.div
        initial={{ opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: DRAFT_EASE }}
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
      transition={{ duration: 0.48, delay, ease: DRAFT_EASE }}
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

const CaliperLine = ({ className, delay = 0.08, origin = "left" }: CaliperLineProps) => (
  <m.span
    aria-hidden="true"
    initial={{ scaleX: 0 }}
    animate={{ scaleX: 1 }}
    transition={{ duration: 0.65, delay, ease: DRAFT_EASE }}
    style={{ transformOrigin: origin }}
    className={className}
  />
);

export { CaliperLine, DraftReveal };
