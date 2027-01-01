"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SpotlightCardProps {
  readonly children: ReactNode;
  readonly className?: string;
}

const SpotlightCard = ({ children, className }: SpotlightCardProps) => {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div onPointerMove={handlePointerMove} className={cn("spotlight-card relative", className)}>
      <span
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      <span
        aria-hidden="true"
        className="spotlight-rim pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
};

export { SpotlightCard };
