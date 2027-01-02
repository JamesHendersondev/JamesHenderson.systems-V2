"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ColomboClock } from "@/components/ui/colombo-clock";
import { cn } from "@/lib/cn";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { hasSeenIntroInSpa, markIntroSeenInSpa } from "@/lib/intro-state";

interface EditorialIntroProps {
  readonly onComplete?: () => void;
}

const NAME = "James Henderson";
const ROLE = "Full-Stack Web Developer · Distributed Systems";
const SPEED = 1.5;

const SCROLL_KEYS = new Set([" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);

const buildTokens = (text: string) => {
  const counts = new Map<string, number>();
  return text.split(" ").map((word) => {
    const wCount = (counts.get(word) ?? 0) + 1;
    counts.set(word, wCount);
    const wId = `w-${word}-${wCount}`;
    const cCounts = new Map<string, number>();
    const chars = Array.from(word).map((char) => {
      const cCount = (cCounts.get(char) ?? 0) + 1;
      cCounts.set(char, cCount);
      return { id: `c-${wId}-${char}-${cCount}`, char };
    });
    return { id: wId, word, chars };
  });
};

const NAME_TOKENS = buildTokens(NAME);
const ROLE_TOKENS = buildTokens(ROLE);

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const EditorialIntro = ({ onComplete }: EditorialIntroProps) => {
  const [dismissed, setDismissed] = useState(() =>
    typeof window !== "undefined" ? hasSeenIntroInSpa() : false,
  );
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useIsomorphicLayoutEffect(() => {
    if (hasSeenIntroInSpa()) {
      delete document.documentElement.dataset.introLocking;
      setDismissed(true);
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) {
      delete document.documentElement.dataset.introLocking;
      return;
    }

    ensureGsapPlugins();
    document.documentElement.dataset.introLocking = "1";

    const blockWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const blockTouch = (event: TouchEvent) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };

    const unlock = () => {
      window.removeEventListener("wheel", blockWheel, { capture: true });
      window.removeEventListener("touchmove", blockTouch, { capture: true });
      delete document.documentElement.dataset.introLocking;
    };

    window.addEventListener("wheel", blockWheel, {
      passive: false,
      capture: true,
    });
    window.addEventListener("touchmove", blockTouch, {
      passive: false,
      capture: true,
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(overlay);
      const tl = gsap.timeline({
        onComplete: () => {
          markIntroSeenInSpa();
          unlock();
          setDismissed(true);
          onCompleteRef.current?.();
        },
      });
      timelineRef.current = tl;

      gsap.set(q("[data-content]"), { autoAlpha: 1 });

      if (reduceMotion) {
        tl.to(overlay, { autoAlpha: 0, duration: 0.2 }, 0.35);
        return;
      }

      gsap.set(q("[data-char], [data-word]"), { yPercent: 125, force3D: true });
      gsap.set(q("[data-meta]"), { autoAlpha: 0, y: 10 });

      tl.to(
        q("[data-meta]"),
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          stagger: 0.04,
        },
        0.04,
      )
        .to(
          q("[data-char]"),
          { yPercent: 0, duration: 0.75, ease: "expo.out", stagger: 0.02 },
          0.08,
        )
        .to(q("[data-word]"), { yPercent: 0, duration: 0.6, ease: "expo.out", stagger: 0.03 }, 0.3)
        .to(
          q("[data-char]"),
          { yPercent: -125, duration: 0.38, ease: "power3.in", stagger: 0.01 },
          0.95,
        )
        .to(
          q("[data-word]"),
          { yPercent: -125, duration: 0.35, ease: "power3.in", stagger: 0.015 },
          1.0,
        )
        .to(q("[data-meta]"), { autoAlpha: 0, y: -10, duration: 0.28, ease: "power2.in" }, 1.05)
        .to(overlay, { yPercent: -100, duration: 0.6, ease: "expo.inOut", force3D: true }, 1.2)
        .to(q("[data-content]"), { yPercent: 35, duration: 0.6, ease: "expo.inOut" }, 1.2);

      tl.timeScale(SPEED);
    }, overlay);

    const skip = () => timelineRef.current?.timeScale(SPEED * 4.5);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        skip();
        return;
      }
      if (SCROLL_KEYS.has(event.key)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    overlay.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", onKeyDown, { capture: true });

    return () => {
      overlay.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", onKeyDown, { capture: true });
      unlock();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      data-intro-overlay
      aria-hidden={dismissed}
      className={cn(
        "fixed inset-0 z-9999 flex h-dvh w-full flex-col justify-between overflow-hidden bg-black text-white select-none",
        dismissed && "pointer-events-none hidden",
      )}
    >
      <div data-content className="invisible flex h-full flex-col justify-between p-6 sm:p-12">
        <div
          data-meta
          className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-white/75"
        >
          <span>{"01 // Runtime Initialize"}</span>
          <div className="flex items-center gap-2">
            <span>Colombo</span>
            <span aria-hidden="true">·</span>
            <ColomboClock />
          </div>
        </div>

        <div className="mx-auto w-full text-center">
          <h1 className="flex flex-wrap justify-center gap-x-[0.6em] font-mono text-[clamp(2rem,7vw,5.5rem)] font-semibold uppercase leading-none tracking-[0.12em] text-white">
            <span className="sr-only">{NAME}</span>
            {NAME_TOKENS.map((token) => (
              <span
                key={token.id}
                aria-hidden="true"
                className="inline-flex overflow-hidden py-[0.12em]"
              >
                {token.chars.map((c) => (
                  <span key={c.id} data-char className="inline-block will-change-transform">
                    {c.char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="mt-6 flex flex-wrap justify-center gap-x-[0.55em] font-mono text-xs uppercase tracking-[0.14em] text-white/75 sm:text-sm">
            <span className="sr-only">{ROLE}</span>
            {ROLE_TOKENS.map((token) => (
              <span
                key={token.id}
                aria-hidden="true"
                className="inline-block overflow-hidden py-0.5"
              >
                <span data-word className="inline-block will-change-transform">
                  {token.word}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div
          data-meta
          className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-white/70"
        >
          <span>Next.js 16 · Cloudflare Workers</span>
          <span>Click or Esc to skip</span>
        </div>
      </div>
    </div>
  );
};
