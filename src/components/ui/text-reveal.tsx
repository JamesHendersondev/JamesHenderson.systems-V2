"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap, SplitText } from "@/lib/gsap";

interface TextRevealProps {
  readonly children: ReactNode;
  readonly as?: "h2" | "h3" | "p";
  readonly id?: string;
  readonly className?: string;
  readonly stagger?: number;
  readonly duration?: number;
}

const TextReveal = ({
  children,
  as = "h2",
  id,
  className,
  stagger = 0.08,
  duration = 0.85,
}: TextRevealProps) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const paraRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = as === "p" ? paraRef.current : headingRef.current;
    if (el === null) {
      return;
    }

    ensureGsapPlugins();
    let cancelled = false;
    let split: SplitText | null = null;
    const mm = gsap.matchMedia();

    const start = () => {
      if (cancelled) {
        return;
      }
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "pb-[0.12em] -mb-[0.12em]",
          onSplit: (instance) => {
            gsap.set(instance.lines, { yPercent: 110, force3D: true });
            return gsap.to(instance.lines, {
              yPercent: 0,
              duration,
              stagger,
              ease: "annnimate",
              force3D: true,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            });
          },
        });
        return () => {
          split?.revert();
          split = null;
        };
      });
    };

    if (document.fonts !== undefined) {
      void document.fonts.ready.then(start);
    } else {
      start();
    }

    return () => {
      cancelled = true;
      split?.revert();
      mm.revert();
    };
  }, [as, duration, stagger]);

  if (as === "p") {
    return (
      <p ref={paraRef} id={id} className={className}>
        {children}
      </p>
    );
  }
  if (as === "h3") {
    return (
      <h3 ref={headingRef} id={id} className={className}>
        {children}
      </h3>
    );
  }
  return (
    <h2 ref={headingRef} id={id} className={className}>
      {children}
    </h2>
  );
};

export { TextReveal };
