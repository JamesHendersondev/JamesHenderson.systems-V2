"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export interface BackToTopProps {
  readonly threshold?: number;
  readonly className?: string;
}

export const BackToTop = ({ threshold = 600, className }: BackToTopProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      data-print-hide="true"
      onClick={scrollToTop}
      aria-label="Back to top of page"
      className={cn(
        "pressable fixed right-5 bottom-6 z-40 inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface/90 px-3.5 py-1.5 font-mono text-xs font-medium text-ink shadow-lg backdrop-blur-md transition-all duration-200 ease-out-expo hover:border-ink/40 sm:right-8",
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-3 opacity-0 pointer-events-none",
        className,
      )}
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Top</span>
    </button>
  );
};
