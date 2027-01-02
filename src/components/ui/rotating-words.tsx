"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface RotatingWordsProps {
  readonly words: readonly string[];
  readonly interval?: number;
  readonly className?: string;
}

export const RotatingWords = ({ words, interval = 2800, className }: RotatingWordsProps) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const activeWordRef = useRef<HTMLSpanElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const el = activeWordRef.current;
    if (!el || words.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ensureGsapPlugins();

    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % words.length;

      gsap.to(el, {
        rotateX: -90,
        yPercent: -80,
        opacity: 0,
        duration: 0.38,
        ease: "power3.in",
        onComplete: () => {
          setCurrentIndex(nextIndex);
          gsap.fromTo(
            el,
            { rotateX: 90, yPercent: 80, opacity: 0 },
            {
              rotateX: 0,
              yPercent: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
            },
          );
        },
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, interval, words.length]);

  const longestWord = words.reduce((longest, w) => (w.length > longest.length ? w : longest), "");

  return (
    <span
      ref={containerRef}
      className={cn(
        "relative inline-flex items-baseline whitespace-nowrap perspective-near",
        className,
      )}
    >
      <span aria-hidden="true" className="invisible whitespace-nowrap select-none">
        {longestWord}
      </span>
      <span
        ref={activeWordRef}
        className="absolute left-0 inline-block origin-center whitespace-nowrap text-signal-text will-change-transform"
      >
        {words[currentIndex]}
      </span>
    </span>
  );
};
