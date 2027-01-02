"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface StaggerRevealProps {
  readonly children: ReactNode;
  readonly as?: "div" | "ol" | "ul";
  readonly className?: string;
  readonly stagger?: number;
  readonly distance?: number;
  readonly duration?: number;
}

const StaggerReveal = ({
  children,
  as = "div",
  className,
  stagger = 0.07,
  distance = 16,
  duration = 0.55,
}: StaggerRevealProps) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const olRef = useRef<HTMLOListElement | null>(null);
  const ulRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const container = as === "ol" ? olRef.current : as === "ul" ? ulRef.current : divRef.current;
    if (container === null || container.children.length === 0) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(container.children, {
        opacity: 0,
        y: distance,
        duration,
        stagger,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 88%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [as, distance, duration, stagger]);

  if (as === "ol") {
    return (
      <ol ref={olRef} className={className}>
        {children}
      </ol>
    );
  }
  if (as === "ul") {
    return (
      <ul ref={ulRef} className={className}>
        {children}
      </ul>
    );
  }
  return (
    <div ref={divRef} className={className}>
      {children}
    </div>
  );
};

export { StaggerReveal };
