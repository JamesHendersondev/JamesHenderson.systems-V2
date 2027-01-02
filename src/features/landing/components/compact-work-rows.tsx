"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/count-up";
import type { FeaturedProject } from "@/config/projects";
import { Link } from "@/i18n/navigation";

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
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const smoothPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    const box = containerRef.current;
    const preview = previewRef.current;
    if (box === null || preview === null) {
      return;
    }

    const tick = () => {
      rafRef.current = 0;
      smoothPos.current.x += (targetPos.current.x - smoothPos.current.x) * 0.18;
      smoothPos.current.y += (targetPos.current.y - smoothPos.current.y) * 0.18;
      preview.style.transform = `translate3d(${(smoothPos.current.x + 24).toFixed(1)}px, ${(smoothPos.current.y - 84).toFixed(1)}px, 0)`;

      if (
        Math.abs(targetPos.current.x - smoothPos.current.x) > 0.3 ||
        Math.abs(targetPos.current.y - smoothPos.current.y) > 0.3
      ) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (event: globalThis.PointerEvent) => {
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

  const handleEnter = (idx: number, event: PointerEvent<HTMLAnchorElement>) => {
    const box = containerRef.current;
    const preview = previewRef.current;
    if (box !== null && preview !== null) {
      const rect = box.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      targetPos.current = { x, y };
      smoothPos.current = { x, y };
      preview.style.transform = `translate3d(${(x + 24).toFixed(1)}px, ${(y - 84).toFixed(1)}px, 0)`;
    }
    setHoveredIdx(idx);
  };

  return (
    <div ref={containerRef} className="relative border-t border-rule pt-2">
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 hidden w-64 overflow-hidden rounded-xl border border-rule bg-surface p-1.5 shadow-2xl transition-[opacity,scale] duration-200 ease-out-expo lg:block"
        style={{
          opacity: hoveredIdx !== null ? 1 : 0,
          scale: hoveredIdx !== null ? 1 : 0.92,
        }}
      >
        <div className="relative aspect-video overflow-hidden rounded-lg bg-canvas-subtle">
          {projects.map((project, idx) => (
            <Image
              key={project.slug}
              src={project.platePath}
              alt=""
              width={512}
              height={288}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200"
              style={{ opacity: hoveredIdx === idx ? 1 : 0 }}
            />
          ))}
        </div>
      </div>

      <ul>
        {projects.map((project, idx) => {
          const parsed = parseTestMetrics(project.testSummary);
          const rowOpacity = hoveredIdx === null ? 1 : hoveredIdx === idx ? 1 : 0.62;
          return (
            <li
              key={project.slug}
              className="border-b border-rule transition-opacity duration-200"
              style={{ opacity: rowOpacity }}
            >
              <Link
                href={`/work/${project.slug}`}
                data-cursor="Open"
                onPointerEnter={(event) => handleEnter(idx, event)}
                onPointerLeave={() => setHoveredIdx(null)}
                className="group grid grid-cols-1 items-center gap-3 px-2 py-5 transition-colors duration-150 hover:bg-canvas-subtle/70 md:grid-cols-[40px_minmax(0,1.35fr)_minmax(0,1fr)_164px_24px] md:gap-5 md:px-4"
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
                <span className="whitespace-nowrap font-mono text-xs text-ink-muted tabular-nums md:text-right">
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
