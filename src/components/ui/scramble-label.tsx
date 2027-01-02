"use client";

import { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface ScrambleLabelProps {
  readonly text: string;
  readonly className?: string;
  readonly revealOnScroll?: boolean;
}

const SCRAMBLE_CHARS = "0123456789ABCDEF/+—";

const ScrambleLabel = ({ text, className, revealOnScroll = false }: ScrambleLabelProps) => {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const visualRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const visual = visualRef.current;
    if (trigger === null || visual === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const runScramble = () => {
        gsap.killTweensOf(visual);
        gsap.to(visual, {
          duration: 0.55,
          ease: "none",
          scrambleText: {
            text,
            chars: SCRAMBLE_CHARS,
            speed: 0.65,
            revealDelay: 0.04,
          },
        });
      };

      if (revealOnScroll) {
        gsap.to(visual, {
          duration: 0.65,
          ease: "none",
          scrambleText: {
            text,
            chars: SCRAMBLE_CHARS,
            speed: 0.6,
            revealDelay: 0.06,
          },
          scrollTrigger: {
            trigger,
            start: "top 92%",
            once: true,
          },
        });
      }

      trigger.addEventListener("pointerenter", runScramble);
      return () => {
        trigger.removeEventListener("pointerenter", runScramble);
      };
    });

    return () => {
      mm.revert();
    };
  }, [revealOnScroll, text]);

  return (
    <span ref={triggerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span ref={visualRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
};

export { ScrambleLabel };
