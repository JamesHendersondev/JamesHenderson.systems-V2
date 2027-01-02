"use client";

import type { LenisOptions } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { type ReactNode, useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/gsap";

const PREVENT_SELECTORS = "[data-lenis-prevent], [role='dialog'], [cmdk-list], textarea, select";

const LENIS_OPTIONS: LenisOptions = {
  autoRaf: false,
  lerp: 0.14,
  smoothWheel: true,
  syncTouch: false,
  anchors: { offset: -68 },
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  overscroll: true,
  prevent: (node) => node.closest(PREVENT_SELECTORS) !== null,
};

const LenisLifecycleBridge = () => {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (lenis === undefined) {
      return;
    }
    ensureGsapPlugins();
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
    };
  }, [lenis]);

  useEffect(() => {
    if (lenis === undefined || pathname.length === 0) {
      return;
    }
    ensureGsapPlugins();
    lenis.resize();
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [lenis, pathname]);

  useEffect(() => {
    if (lenis === undefined || typeof document === "undefined") {
      return;
    }

    const syncScrollLock = () => {
      if (document.body.hasAttribute("data-scroll-locked")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncScrollLock();

    const observer = new MutationObserver(syncScrollLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked", "style"],
    });

    return () => {
      observer.disconnect();
    };
  }, [lenis]);

  return null;
};

interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => (
  <ReactLenis root options={LENIS_OPTIONS}>
    <LenisLifecycleBridge />
    {children}
  </ReactLenis>
);

export { SmoothScrollProvider };
