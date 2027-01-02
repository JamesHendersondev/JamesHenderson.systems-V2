"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Award, X } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/text-reveal";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export interface CertificateEntry {
  readonly key: string;
  readonly title: string;
  readonly meta: string;
  readonly imagePath: string;
}

interface CertificatesShowcaseProps {
  readonly heading: string;
  readonly note: string;
  readonly verifyLabel: string;
  readonly viewLabel: string;
  readonly closeLabel: string;
  readonly issuerLabel: string;
  readonly certificates: readonly CertificateEntry[];
}

const CertificatesShowcase = ({
  heading,
  note,
  verifyLabel,
  viewLabel,
  closeLabel,
  issuerLabel,
  certificates,
}: CertificatesShowcaseProps) => {
  const listWrapRef = useRef<HTMLDivElement | null>(null);
  const ulRef = useRef<HTMLUListElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const smoothPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [selected, setSelected] = useState<CertificateEntry | null>(null);

  useEffect(() => {
    const ul = ulRef.current;
    if (ul === null) {
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ul.children, {
        opacity: 0,
        y: 12,
        duration: 0.48,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ul,
          start: "top 88%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const box = listWrapRef.current;
    const preview = previewRef.current;
    if (box === null || preview === null) {
      return;
    }

    const tick = () => {
      rafRef.current = 0;
      smoothPos.current.x += (targetPos.current.x - smoothPos.current.x) * 0.16;
      smoothPos.current.y += (targetPos.current.y - smoothPos.current.y) * 0.16;
      preview.style.transform = `translate3d(${(smoothPos.current.x + 24).toFixed(1)}px, ${(smoothPos.current.y - 110).toFixed(1)}px, 0)`;

      if (
        Math.abs(targetPos.current.x - smoothPos.current.x) > 0.3 ||
        Math.abs(targetPos.current.y - smoothPos.current.y) > 0.3
      ) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const rect = box.getBoundingClientRect();
      targetPos.current.x = event.clientX - rect.left;
      targetPos.current.y = event.clientY - rect.top;
      if (rafRef.current === 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    box.addEventListener("pointermove", onMove);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      box.removeEventListener("pointermove", onMove);
    };
  }, []);

  const handleRowEnter = (key: string, event: PointerEvent<HTMLButtonElement>) => {
    const box = listWrapRef.current;
    if (box !== null) {
      const rect = box.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      targetPos.current = { x, y };
      smoothPos.current = { x, y };
    }
    setHoveredKey(key);
  };

  return (
    <div>
      <TextReveal as="h2" className="text-2xl font-medium tracking-tight text-ink">
        {heading}
      </TextReveal>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {note}{" "}
        <a
          href="https://open.uom.lk/lms/mod/customcert/verify_certificate.php"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-signal-text hover:underline"
        >
          {verifyLabel} ↗
        </a>
      </p>

      <div ref={listWrapRef} className="relative mt-6">
        <div
          ref={previewRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-20 hidden w-72 overflow-hidden rounded-xl border border-rule bg-surface p-1.5 shadow-2xl transition-[opacity,scale] duration-200 ease-out-expo lg:block"
          style={{
            opacity: hoveredKey !== null && selected === null ? 1 : 0,
            scale: hoveredKey !== null && selected === null ? 1 : 0.92,
          }}
        >
          <div className="relative aspect-[1.41/1] overflow-hidden rounded-lg bg-canvas-subtle">
            {certificates.map((cert) => (
              <Image
                key={cert.key}
                src={cert.imagePath}
                alt=""
                width={640}
                height={452}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200"
                style={{ opacity: hoveredKey === cert.key ? 1 : 0 }}
              />
            ))}
          </div>
        </div>

        <ul ref={ulRef} className="border-y border-rule text-sm">
          {certificates.map((cert) => (
            <li key={cert.key} className="border-b border-rule">
              <button
                type="button"
                data-cursor="CERT"
                onPointerEnter={(event) => handleRowEnter(cert.key, event)}
                onPointerLeave={() => setHoveredKey(null)}
                onClick={() => {
                  setHoveredKey(null);
                  setSelected(cert);
                }}
                className="group flex w-full flex-col items-start justify-between gap-2 px-2 py-4 text-left transition-colors hover:bg-canvas-subtle/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:flex-row sm:items-center sm:gap-4 sm:px-3"
              >
                <span className="inline-flex items-center gap-2.5 font-medium text-ink">
                  <Award
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-signal-text"
                  />
                  <span>{cert.title}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-ink-muted tabular-nums">
                  <span translate="no">{cert.meta}</span>
                  <span className="rounded-full border border-rule bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink transition-colors group-hover:border-signal/50 group-hover:text-signal-text">
                    {viewLabel}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px]" />
          <Dialog.Content
            data-lenis-prevent
            className="palette-content fixed top-1/2 left-1/2 z-50 max-h-[92vh] w-[min(94vw,840px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-y-contain rounded-2xl border border-rule bg-canvas p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div className="min-w-0">
                <Dialog.Title className="text-base font-medium text-ink sm:text-lg">
                  {selected?.title ?? ""}
                </Dialog.Title>
                <Dialog.Description className="mt-1 font-mono text-xs text-ink-muted tabular-nums">
                  {issuerLabel} · {selected?.meta ?? ""}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <Button size="icon" variant="ghost" aria-label={closeLabel}>
                  <X aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Dialog.Close>
            </div>

            {selected !== null ? (
              <div className="mt-5 space-y-4">
                <div className="overflow-hidden rounded-xl border border-rule bg-surface p-2">
                  <Image
                    src={selected.imagePath}
                    alt={`${selected.title} — ${issuerLabel}`}
                    width={1400}
                    height={990}
                    sizes="(max-width: 767px) 90vw, 760px"
                    className="h-auto w-full rounded-lg object-contain"
                  />
                </div>
                <div className="flex justify-end">
                  <a
                    href="https://open.uom.lk/lms/mod/customcert/verify_certificate.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal-text hover:underline"
                  >
                    <span>{verifyLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export { CertificatesShowcase };
