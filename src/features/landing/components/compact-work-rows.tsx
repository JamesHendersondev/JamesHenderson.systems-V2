"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { CountUp } from "@/components/ui/count-up";
import type { FeaturedProject } from "@/config/projects";
import { Link } from "@/i18n/navigation";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

interface CompactWorkRowsProps {
  readonly projects: readonly FeaturedProject[];
  readonly descriptions: Readonly<Record<string, string>>;
  readonly openRowAriaPrefix: string;
}

const parseTestMetrics = (
  summary: string,
): { readonly count: number; readonly rest: string } | null => {
  const match = /^(\d+)\s+(.*)$/.exec(summary.trim());
  if (match?.[1] === undefined || match[2] === undefined) {
    return null;
  }
  return { count: Number(match[1]), rest: match[2] };
};

const CompactWorkRows = ({ projects, descriptions, openRowAriaPrefix }: CompactWorkRowsProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const imgWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const box = containerRef.current;
    const preview = previewRef.current;
    const rows = rowRefs.current.slice(0, projects.length);
    const wraps = imgWrapRefs.current.slice(0, projects.length);
    if (box === null || preview === null || rows.length === 0) {
      return;
    }

    ensureGsapPlugins();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let activeIdx = -1;
    let layer = 1;
    const targetPos = { x: 0, y: 0 };
    const smoothPos = { x: 0, y: 0 };
    let raf = 0;

    const resetOpacities = () => {
      for (const row of rows) {
        if (row !== null) {
          row.style.opacity = "1";
        }
      }
    };

    const showPreview = (nextIdx: number) => {
      if (nextIdx === activeIdx) {
        return;
      }
      const dir = activeIdx < 0 ? 1 : Math.sign(nextIdx - activeIdx);
      activeIdx = nextIdx;
      const wrap = wraps[nextIdx];
      if (wrap === null || wrap === undefined) {
        return;
      }
      layer += 1;
      wrap.style.zIndex = String(layer);
      const fromClip = dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)";
      gsap.killTweensOf(wrap);
      if (reduce) {
        gsap.set(wrap, { clipPath: "inset(0% 0% 0% 0%)" });
      } else {
        gsap.fromTo(
          wrap,
          { clipPath: fromClip },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "annnimate" },
        );
      }
    };

    const tick = () => {
      raf = 0;
      smoothPos.x += (targetPos.x - smoothPos.x) * 0.18;
      smoothPos.y += (targetPos.y - smoothPos.y) * 0.18;
      preview.style.transform = `translate3d(${(smoothPos.x + 24).toFixed(1)}px, ${(smoothPos.y - 84).toFixed(1)}px, 0)`;

      if (Math.abs(targetPos.x - smoothPos.x) > 0.3 || Math.abs(targetPos.y - smoothPos.y) > 0.3) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!finePointer || event.pointerType !== "mouse") {
        return;
      }
      const rect = box.getBoundingClientRect();
      const relY = event.clientY - rect.top;
      targetPos.x = event.clientX - rect.left;
      targetPos.y = relY;

      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      rows.forEach((row, idx) => {
        if (row === null) {
          return;
        }
        const rr = row.getBoundingClientRect();
        const center = rr.top - rect.top + rr.height / 2;
        const dist = Math.abs(relY - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
        const near = Math.max(0, 1 - dist / 140);
        row.style.opacity = (0.58 + 0.42 * near).toFixed(3);
      });

      preview.style.opacity = "1";
      preview.style.scale = "1";
      showPreview(closestIdx);

      if (raf === 0) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      activeIdx = -1;
      preview.style.opacity = "0";
      preview.style.scale = "0.94";
      resetOpacities();
    };

    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      resetOpacities();
    };
  }, [projects.length]);

  return (
    <div ref={containerRef} className="relative border-t border-rule pt-2">
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 hidden w-64 overflow-hidden rounded-xl border border-rule bg-surface p-1.5 shadow-2xl transition-[opacity,scale] duration-200 ease-out-expo lg:block"
        style={{ opacity: 0, scale: 0.94 }}
      >
        <div className="relative aspect-video overflow-hidden rounded-lg bg-canvas-subtle">
          {projects.map((project, idx) => (
            <div
              key={project.slug}
              ref={(el) => {
                imgWrapRefs.current[idx] = el;
              }}
              className="absolute inset-0"
              style={{
                clipPath: idx === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
              }}
            >
              <Image
                src={project.platePath}
                alt=""
                width={512}
                height={288}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <ul>
        {projects.map((project, idx) => {
          const parsed = parseTestMetrics(project.testSummary);
          return (
            <li
              key={project.slug}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              className="border-b border-rule transition-opacity duration-200"
            >
              <Link
                href={`/work/${project.slug}`}
                data-cursor="Open"
                className="group grid grid-cols-1 items-center gap-3 px-2 py-5 transition-colors duration-150 hover:bg-canvas-subtle/70 md:grid-cols-[40px_minmax(0,1.4fr)_minmax(0,1fr)_124px_24px] md:gap-5 md:px-4"
              >
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {project.index}
                </span>
                <div className="min-w-0">
                  <span className="sr-only">{openRowAriaPrefix} </span>
                  <span
                    translate="no"
                    className="relative inline-block text-base font-medium text-ink"
                  >
                    {project.name}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-200 ease-out-expo group-hover:scale-x-100"
                    />
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-body md:line-clamp-1">
                    {descriptions[project.slug]}
                  </span>
                </div>
                <span className="truncate font-mono text-xs text-ink-muted">
                  {project.stackSummary}
                </span>
                <span className="font-mono text-xs text-ink-muted tabular-nums md:text-right">
                  {parsed !== null ? (
                    <>
                      <CountUp to={parsed.count} /> {parsed.rest}
                    </>
                  ) : (
                    project.testSummary
                  )}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 justify-self-end text-ink-muted transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-text md:block"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export { CompactWorkRows };
