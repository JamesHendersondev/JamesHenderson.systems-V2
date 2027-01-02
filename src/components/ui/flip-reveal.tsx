"use client";

import { type ComponentProps, useEffect, useLayoutEffect, useRef } from "react";
import { ensureGsapPlugins, Flip, gsap } from "@/lib/gsap";

type FlipRevealItemProps = {
  readonly flipKey: string;
} & ComponentProps<"div">;

const FlipRevealItem = ({ flipKey, ...props }: FlipRevealItemProps) => (
  <div data-flip={flipKey} {...props} />
);

type FlipRevealProps = {
  readonly keys: readonly string[];
  readonly showClass?: string;
  readonly hideClass?: string;
} & ComponentProps<"div">;

const applyClassTokens = (el: HTMLElement, raw: string, add: boolean) => {
  for (const token of raw.split(/\s+/)) {
    if (token !== "") {
      el.classList.toggle(token, add);
    }
  }
};

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FlipReveal = ({
  keys,
  hideClass = "hidden",
  showClass = "flex",
  ...props
}: FlipRevealProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(false);
  const keysKey = keys.join("|");

  useIsomorphicLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (wrapper === null) {
      return;
    }

    ensureGsapPlugins();
    const items = gsap.utils.toArray<HTMLElement>("[data-flip]", wrapper);
    const activeKeys = keysKey === "" ? [] : keysKey.split("|");
    const isMatch = (key: string | null) =>
      key !== null && (activeKeys.includes("all") || activeKeys.includes(key));

    const updateClasses = () => {
      for (const item of items) {
        const visible = isMatch(item.getAttribute("data-flip"));
        applyClassTokens(item, hideClass, !visible);
        applyClassTokens(item, showClass, visible);
      }
    };

    if (!mountedRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mountedRef.current = true;
      updateClasses();
      return;
    }

    const state = Flip.getState(items);
    updateClasses();

    const tween = Flip.from(state, {
      duration: 0.55,
      scale: true,
      ease: "power2.inOut",
      stagger: 0.04,
      absolute: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.9,
          duration: 0.35,
          ease: "power2.in",
        }),
    });

    return () => {
      tween.kill();
    };
  }, [hideClass, keysKey, showClass]);

  return <div {...props} ref={wrapperRef} />;
};

export { FlipReveal, FlipRevealItem };
