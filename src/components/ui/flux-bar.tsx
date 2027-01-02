"use client";

import { m, useReducedMotion } from "motion/react";

const FluxBar = () => {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <div
      role="progressbar"
      aria-label="Sending message"
      className="relative h-0.5 w-full overflow-hidden rounded-full bg-rule"
    >
      <m.div
        aria-hidden="true"
        className="h-full w-1/2 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #1d4ed8 30%, #60a5fa 65%, transparent 100%)",
        }}
        initial={prefersReduced ? { x: "0%" } : { x: "-100%" }}
        animate={prefersReduced ? { x: "0%" } : { x: ["-100%", "220%"] }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : {
                duration: 1.25,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }
        }
      />
    </div>
  );
};

export { FluxBar };
