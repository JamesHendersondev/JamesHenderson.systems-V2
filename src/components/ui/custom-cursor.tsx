"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";

const resolveCursorLabel = (target: Element): string => {
  const explicit = target.closest<HTMLElement>("[data-cursor]");
  if (explicit?.dataset.cursor?.trim()) {
    return explicit.dataset.cursor.trim();
  }
  const anchor = target.closest<HTMLAnchorElement>("a[href]");
  if (anchor === null) {
    return "";
  }
  if (anchor.hasAttribute("download")) {
    return "PDF";
  }
  const href = anchor.getAttribute("href") ?? "";
  if (href.startsWith("/work/") || href.startsWith("/de/work/")) {
    return "OPEN";
  }
  if (href.startsWith("/notes/") || href.startsWith("/de/notes/")) {
    return "READ";
  }
  if (anchor.target === "_blank") {
    return "↗";
  }
  return "";
};

const CustomCursor = () => {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (dot === null || ring === null || label === null) {
      return;
    }

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/de/admin");

    if (!isFinePointer || prefersReduced || isAdmin) {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;
    let visible = false;
    let pressed = false;
    let mode: "idle" | "link" | "button" | "label" = "idle";
    let activeText = "";
    let onDark = false;

    const syncStyles = () => {
      const pressScale = pressed ? 0.85 : 1;
      label.textContent = activeText;

      if (mode === "label") {
        dot.style.opacity = "0";
        ring.style.opacity = visible ? "1" : "0";
        ring.style.mixBlendMode = "normal";
        ring.style.width = activeText.length > 2 ? "76px" : "50px";
        ring.style.height = activeText.length > 2 ? "76px" : "50px";
        ring.style.backgroundColor = onDark ? "#f4f6fa" : "#0b101b";
        ring.style.color = onDark ? "#080c14" : "#f4f6fa";
        ring.style.borderColor = "transparent";
        ring.style.boxShadow = "0 14px 34px -14px rgba(0,0,0,0.48)";
        ring.style.scale = String(pressScale);
        label.style.opacity = "1";
      } else if (mode === "link") {
        dot.style.opacity = visible ? "1" : "0";
        ring.style.opacity = visible ? "1" : "0";
        ring.style.mixBlendMode = "difference";
        ring.style.width = "32px";
        ring.style.height = "32px";
        ring.style.backgroundColor = "transparent";
        ring.style.borderColor = "rgba(255,255,255,0.9)";
        ring.style.boxShadow = "none";
        ring.style.scale = String(pressScale);
        label.style.opacity = "0";
      } else if (mode === "button") {
        dot.style.opacity = "0";
        ring.style.opacity = "0";
        label.style.opacity = "0";
      } else {
        dot.style.opacity = visible ? "1" : "0";
        ring.style.opacity = visible ? "1" : "0";
        ring.style.mixBlendMode = "difference";
        ring.style.width = "24px";
        ring.style.height = "24px";
        ring.style.backgroundColor = "transparent";
        ring.style.borderColor = "rgba(255,255,255,0.55)";
        ring.style.boxShadow = "none";
        ring.style.scale = String(pressScale);
        label.style.opacity = "0";
      }
    };

    const tick = () => {
      raf = 0;
      dotX += (targetX - dotX) * 0.52;
      dotY += (targetY - dotY) * 0.52;
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      const moving =
        Math.abs(targetX - ringX) > 0.2 ||
        Math.abs(targetY - ringY) > 0.2 ||
        Math.abs(targetX - dotX) > 0.2 ||
        Math.abs(targetY - dotY) > 0.2;
      if (moving) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (raf === 0) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        dotX = targetX;
        dotY = targetY;
        ringX = targetX;
        ringY = targetY;
        visible = true;
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      const onInput = targetEl?.closest("input, textarea, select, [contenteditable='true']");
      if (onInput) {
        dot.style.opacity = "0";
        ring.style.opacity = "0";
        return;
      }

      const darkSurface =
        document.documentElement.dataset.theme === "dark" ||
        targetEl?.closest(".surface-dark") !== null;
      const nextText = targetEl !== null ? resolveCursorLabel(targetEl) : "";
      const nextMode: "idle" | "link" | "button" | "label" =
        nextText !== ""
          ? "label"
          : targetEl?.closest("button, [role='button'], [role='tab']")
            ? "button"
            : targetEl?.closest("a")
              ? "link"
              : "idle";

      if (nextMode !== mode || nextText !== activeText || darkSurface !== onDark) {
        mode = nextMode;
        activeText = nextText;
        onDark = darkSurface;
        syncStyles();
      } else if (mode === "idle" || mode === "link") {
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      wake();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) {
        return;
      }
      pressed = true;
      syncStyles();
    };

    const onPointerUp = () => {
      if (!pressed) {
        return;
      }
      pressed = false;
      syncStyles();
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-60 hidden h-6 w-6 items-center justify-center rounded-full border border-white/55 opacity-0 mix-blend-difference transition-[width,height,background-color,border-color,opacity,scale] duration-200 ease-out-expo md:flex"
        style={{ willChange: "transform, width, height, scale" }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap opacity-0 transition-opacity duration-150"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-60 hidden h-1.5 w-1.5 rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-150 md:block"
        style={{ willChange: "transform" }}
      />
    </>
  );
};

export { CustomCursor };
