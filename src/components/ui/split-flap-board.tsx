"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface SplitFlapBoardProps {
  readonly text: string;
  readonly label?: string;
  readonly className?: string;
}

const ALPHABET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-·./+:";

export const SplitFlapBoard = ({ text, label, className }: SplitFlapBoardProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leafRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const slotIds = useMemo(() => {
    const counts = new Map<string, number>();
    return text
      .toUpperCase()
      .split("")
      .map((ch) => {
        const c = (counts.get(ch) ?? 0) + 1;
        counts.set(ch, c);
        return `slot-${ch}-${c}`;
      });
  }, [text]);

  const [displayedChars, setDisplayedChars] = useState<string[]>(() =>
    text
      .toUpperCase()
      .split("")
      .map(() => " "),
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targetChars = text.toUpperCase().split("");
    setDisplayedChars(targetChars.map(() => " "));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedChars(targetChars);
      return;
    }

    ensureGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      targetChars.forEach((finalChar, idx) => {
        const leaf = leafRefs.current[idx];
        if (!leaf) return;

        let flips = 0;
        const totalFlips = 3 + (idx % 4);

        gsap.to(leaf, {
          rotateX: -180,
          duration: 0.1,
          repeat: totalFlips,
          delay: idx * 0.03,
          ease: "power1.inOut",
          onRepeat: () => {
            flips += 1;
            const randomChar = ALPHABET[Math.floor(Math.random() * ALPHABET.length)] ?? finalChar;
            setDisplayedChars((prev) => {
              const next = [...prev];
              next[idx] = flips >= totalFlips ? finalChar : randomChar;
              return next;
            });
          },
          onComplete: () => {
            setDisplayedChars((prev) => {
              const next = [...prev];
              next[idx] = finalChar;
              return next;
            });
            gsap.set(leaf, { rotateX: 0 });
          },
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, [text]);

  return (
    <div ref={containerRef} className={cn("space-y-2.5 select-none", className)}>
      {label ? (
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">{label}</p>
      ) : null}

      <div className="flex flex-wrap items-center gap-1">
        {slotIds.map((slotId, i) => {
          const char = displayedChars[i] ?? " ";
          return (
            <span key={slotId} className="perspective-[200px]">
              <span
                ref={(el) => {
                  leafRefs.current[i] = el;
                }}
                className="relative inline-flex h-8 w-5.5 flex-col items-center justify-center overflow-hidden rounded-xs border border-white/10 bg-[#0d1422] font-mono text-xs font-semibold text-white shadow-xs will-change-transform sm:h-9 sm:w-6 sm:text-sm"
              >
                <span className="h-1/2 w-full overflow-hidden border-b border-black/50 bg-white/4 text-center leading-[2.4]">
                  {char === " " ? "\u00A0" : char}
                </span>
                <span className="h-1/2 w-full overflow-hidden bg-white/2 text-center leading-[0.2]">
                  {char === " " ? "\u00A0" : char}
                </span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
