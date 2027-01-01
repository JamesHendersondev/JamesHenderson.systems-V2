"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";

const CustomCursor = () => {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const label = labelRef.current;
    if (dot === null || label === null) {
      return;
    }

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/de/admin");

    if (!isFinePointer || prefersReduced || isAdmin) {
      dot.style.opacity = "0";
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let raf = 0;
    let visible = false;
    let mode: "idle" | "link" | "label" = "idle";
    let currentLabel = "";

    const applyAppearance = (nextMode: "idle" | "link" | "label", text: string) => {
      if (nextMode === mode && text === currentLabel) {
        return;
      }
      mode = nextMode;
      currentLabel = text;
      label.textContent = text;

      if (nextMode === "label") {
        dot.style.width = "76px";
        dot.style.height = "76px";
        dot.style.backgroundColor = "var(--color-ink)";
        dot.style.color = "var(--color-canvas)";
        dot.style.borderColor = "transparent";
        label.style.opacity = "1";
      } else if (nextMode === "link") {
        dot.style.width = "28px";
        dot.style.height = "28px";
        dot.style.backgroundColor = "transparent";
        dot.style.borderColor = "var(--color-ink)";
        label.style.opacity = "0";
      } else {
        dot.style.width = "10px";
        dot.style.height = "10px";
        dot.style.backgroundColor = "var(--color-ink)";
        dot.style.borderColor = "transparent";
        label.style.opacity = "0";
      }
    };

    const tick = () => {
      raf = 0;
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      dot.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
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
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      const onInput = targetEl?.closest("input, textarea, select, [contenteditable='true']");
      if (onInput) {
        dot.style.opacity = "0";
        return;
      }

      dot.style.opacity = "1";
      const labelled = targetEl?.closest<HTMLElement>("[data-cursor]");
      const cursorText = labelled?.dataset.cursor?.trim() ?? "";
      if (cursorText !== "") {
        applyAppearance("label", cursorText);
      } else if (targetEl?.closest("a, button")) {
        applyAppearance("link", "");
      } else {
        applyAppearance("idle", "");
      }
      wake();
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [pathname]);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-60 hidden h-2.5 w-2.5 items-center justify-center rounded-full border border-transparent bg-ink opacity-0 transition-[width,height,background-color,border-color,opacity] duration-200 ease-out-expo md:flex"
      style={{ willChange: "transform, width, height" }}
    >
      <span
        ref={labelRef}
        className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] whitespace-nowrap opacity-0 transition-opacity duration-150"
      />
    </div>
  );
};

export { CustomCursor };
