"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface ScrambleLabelProps {
  readonly text: string;
  readonly className?: string;
  readonly revealOnScroll?: boolean;
}

const SCRAMBLE_CHARS = "0123456789ABCDEF/+—";

const buildNoise = (source: string): string =>
  [...source]
    .map((ch) =>
      ch === " " || ch === "·"
        ? ch
        : (SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)] ?? ch),
    )
    .join("");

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
      const charCount = Math.max(1, text.replace(/\s/g, "").length);
      const duration = 0.55;
      const secondPhaseDelay = duration / charCount;

      const runDualScramble = () => {
        gsap.killTweensOf(visual);
        visual.textContent = text;
        const noiseTarget = buildNoise(text);
        const tl = gsap.timeline();
        tl.to(visual, {
          duration,
          ease: "none",
          scrambleText: {
            text: noiseTarget,
            chars: SCRAMBLE_CHARS,
            speed: 1,
            revealDelay: 0.08,
            oldClass: "text-ink-muted",
            newClass: "text-signal-text",
          },
        });
        tl.to(
          visual,
          {
            duration,
            ease: "none",
            scrambleText: {
              text,
              chars: SCRAMBLE_CHARS,
              speed: 1,
              revealDelay: 0.08,
              oldClass: "text-signal-text",
              newClass: "text-ink-muted",
            },
          },
          secondPhaseDelay,
        );
      };

      let scrollTriggerInstance: gsap.core.Timeline | null = null;
      if (revealOnScroll) {
        scrollTriggerInstance = gsap.timeline({
          scrollTrigger: {
            trigger,
            start: "top 92%",
            once: true,
            onEnter: runDualScramble,
          },
        });
      }

      trigger.addEventListener("pointerenter", runDualScramble);
      return () => {
        trigger.removeEventListener("pointerenter", runDualScramble);
        scrollTriggerInstance?.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [revealOnScroll, text]);

  return (
    <span ref={triggerRef} className={cn("relative inline-block", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible whitespace-nowrap select-none">
        {text}
      </span>
      <span
        ref={visualRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 whitespace-nowrap"
      >
        {text}
      </span>
    </span>
  );
};

export { ScrambleLabel };
