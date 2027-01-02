"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export interface PlateLightboxProps {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly width?: number;
  readonly height?: number;
  readonly priority?: boolean;
}

export const PlateLightbox = ({
  src,
  alt,
  title,
  width = 1344,
  height = 756,
  priority = false,
}: PlateLightboxProps) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const trRef = useRef<SVGPathElement | null>(null);
  const blRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const tr = trRef.current;
    const bl = blRef.current;
    if (trigger === null || tr === null || bl === null) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    ensureGsapPlugins();

    const onEnter = () => {
      gsap.to(tr, {
        x: 1.75,
        y: -1.75,
        duration: 0.35,
        ease: "annnimateInOut",
        overwrite: "auto",
      });
      gsap.to(bl, {
        x: -1.75,
        y: 1.75,
        duration: 0.35,
        ease: "annnimateInOut",
        overwrite: "auto",
      });
    };
    const onLeave = () => {
      gsap.to([tr, bl], {
        x: 0,
        y: 0,
        duration: 0.35,
        ease: "annnimateInOut",
        overwrite: "auto",
      });
    };

    trigger.addEventListener("pointerenter", onEnter);
    trigger.addEventListener("pointerleave", onLeave);
    return () => {
      trigger.removeEventListener("pointerenter", onEnter);
      trigger.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([tr, bl]);
    };
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          ref={triggerRef}
          type="button"
          data-cursor="Zoom"
          aria-label={`Inspect ${title} plate in full resolution`}
          className="group/lightbox relative block h-full w-full overflow-hidden rounded-lg bg-canvas-subtle text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            preload={priority}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(max-width: 1023px) 92vw, 520px"
            className="plate-frame h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover/lightbox:scale-[1.015]"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-xs transition-colors group-hover/lightbox:bg-black/80">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-3.5 w-3.5 overflow-visible"
            >
              <path
                ref={trRef}
                d="M10 2H14V6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={blRef}
                d="M6 14H2V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Expand</span>
          </span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md animate-in fade-in duration-200" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[95vh] w-[min(96vw,1280px)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl border border-white/12 bg-band-dark p-4 text-white shadow-2xl sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <Dialog.Title className="truncate font-mono text-xs font-semibold uppercase tracking-[0.06em] text-white/90">
              {title} · Architecture Plate
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close lightbox"
                className="pressable rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">{alt}</Dialog.Description>

          <div className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-[#04060a]">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="96vw"
              className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
          <p className="mt-3 text-center font-mono text-[11px] text-white/50">
            Esc or click outside to dismiss · High-resolution WebP plate
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
