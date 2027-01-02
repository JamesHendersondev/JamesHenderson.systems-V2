"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";

const resolveCursorLabel = (target: Element): string => {
  if (target.closest("header, nav, [role='dialog'], [cmdk-root]")) {
    return "";
  }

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
  if (anchor.target === "_blank") {
    return "↗";
  }

  const href = anchor.getAttribute("href") ?? "";
  if (href.startsWith("/work/") || href.startsWith("/de/work/")) {
    return "OPEN";
  }
  if (href.startsWith("/notes/") || href.startsWith("/de/notes/")) {
    return "READ";
  }

  return "";
};

const CustomCursor = () => {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (cursor === null || label === null) {
      return;
    }

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/de/admin");

    if (!isFinePointer || prefersReduced || isAdmin) {
      cursor.style.display = "none";
      return;
    }

    cursor.style.display = "flex";

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let raf = 0;
    let visible = false;
    let pressed = false;
    let mode: "idle" | "hover" | "label" = "idle";
    let activeText = "";
    let onDark = false;

    const render = () => {
      const pressScale = pressed ? 0.88 : 1;
      label.textContent = activeText;

      if (mode === "label") {
        cursor.style.mixBlendMode = "normal";
        const size = activeText.length > 2 ? 72 : 48;
        cursor.style.width = `${size}px`;
        cursor.style.height = `${size}px`;
        cursor.style.backgroundColor = onDark ? "#f4f6fa" : "#0b101b";
        cursor.style.color = onDark ? "#080c14" : "#f4f6fa";
        cursor.style.border = "none";
        cursor.style.boxShadow = "0 12px 30px -10px rgba(0,0,0,0.5)";
        label.style.opacity = "1";
      } else if (mode === "hover") {
        cursor.style.mixBlendMode = "difference";
        cursor.style.width = "28px";
        cursor.style.height = "28px";
        cursor.style.backgroundColor = "transparent";
        cursor.style.color = "transparent";
        cursor.style.border = "1.5px solid rgba(255, 255, 255, 0.85)";
        cursor.style.boxShadow = "none";
        label.style.opacity = "0";
      } else {
        cursor.style.mixBlendMode = "difference";
        cursor.style.width = "10px";
        cursor.style.height = "10px";
        cursor.style.backgroundColor = "#ffffff";
        cursor.style.color = "transparent";
        cursor.style.border = "none";
        cursor.style.boxShadow = "none";
        label.style.opacity = "0";
      }

      cursor.style.transform = `translate3d(${(curX - (mode === "label" ? (activeText.length > 2 ? 36 : 24) : mode === "hover" ? 14 : 5)).toFixed(1)}px, ${(curY - (mode === "label" ? (activeText.length > 2 ? 36 : 24) : mode === "hover" ? 14 : 5)).toFixed(1)}px, 0) scale(${pressScale})`;
    };

    const tick = () => {
      raf = 0;
      curX += (targetX - curX) * 0.24;
      curY += (targetY - curY) * 0.24;
      render();

      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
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
        curX = targetX;
        curY = targetY;
        visible = true;
        cursor.style.opacity = "1";
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      const onInput = targetEl?.closest("input, textarea, select, [contenteditable='true']");
      if (onInput) {
        cursor.style.opacity = "0";
        return;
      }
      cursor.style.opacity = "1";

      const darkSurface =
        document.documentElement.dataset.theme === "dark" ||
        targetEl?.closest(".surface-dark") !== null;

      const nextLabel = targetEl !== null ? resolveCursorLabel(targetEl) : "";
      const isClickable = targetEl?.closest("a, button, [role='button'], [role='tab']") !== null;

      const nextMode: "idle" | "hover" | "label" =
        nextLabel !== "" ? "label" : isClickable ? "hover" : "idle";

      if (nextMode !== mode || nextLabel !== activeText || darkSurface !== onDark) {
        mode = nextMode;
        activeText = nextLabel;
        onDark = darkSurface;
        render();
      }
      wake();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) {
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      pressed = true;
      render();
      wake();
    };

    const onPointerUp = () => {
      if (!pressed) {
        return;
      }
      pressed = false;
      render();
      wake();
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      cursor.style.opacity = "0";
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
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-60 hidden items-center justify-center rounded-full opacity-0 transition-[width,height,background-color,border-color,box-shadow,color] duration-180 ease-out-expo md:flex"
      style={{ willChange: "transform, width, height" }}
    >
      <span
        ref={labelRef}
        className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap opacity-0 transition-opacity duration-150"
      />
    </div>
  );
};

export { CustomCursor };
