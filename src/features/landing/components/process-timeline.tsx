"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { TextReveal } from "@/components/ui/text-reveal";
import { Link } from "@/i18n/navigation";
import { ensureGsapPlugins, gsap, MotionPathPlugin, ScrollTrigger } from "@/lib/gsap";

export interface ProcessStepItem {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  readonly active: boolean;
}

export interface ProcessTimelineLabels {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly cta: string;
  readonly steps: readonly ProcessStepItem[];
}

interface ProcessTimelineProps {
  readonly labels: ProcessTimelineLabels;
}

interface DigitColumn {
  readonly id: string;
  readonly isDigit: boolean;
  readonly ch: string;
  readonly glyphs: readonly string[];
  readonly hidden: number;
  readonly target: number;
}

const columnsFor = (num: string): readonly DigitColumn[] =>
  num
    .trim()
    .split("")
    .map((ch, pos) => {
      if (!/[0-9]/.test(ch)) {
        return {
          id: `c${pos}`,
          isDigit: false,
          ch,
          glyphs: [],
          hidden: 0,
          target: 0,
        };
      }
      const d = Number.parseInt(ch, 10);
      const len = d + 1;
      return {
        id: `d${pos}`,
        isDigit: true,
        ch,
        glyphs: Array.from({ length: len }, (_, g) => String(g)),
        hidden: 100 / len,
        target: (-d * 100) / len,
      };
    });

const ProcessTimeline = ({ labels }: ProcessTimelineProps) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const beadRef = useRef<HTMLSpanElement | null>(null);
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const desktopGhostRef = useRef<SVGPathElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const mobileGhostRef = useRef<SVGPathElement | null>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stripRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const scrollToStepRef = useRef<((idx: number) => void) | null>(null);

  const columns = useMemo(() => labels.steps.map((s) => columnsFor(s.num)), [labels.steps]);

  useEffect(() => {
    const rail = railRef.current;
    const bead = beadRef.current;
    const desktopPath = desktopPathRef.current;
    const mobilePath = mobilePathRef.current;
    if (rail === null || bead === null || desktopPath === null || mobilePath === null) {
      return;
    }

    ensureGsapPlugins();

    const stepState = labels.steps.map((step, i) => {
      const el = stepRefs.current[i] ?? null;
      const btn = btnRefs.current[i] ?? null;
      const num = numRefs.current[i] ?? null;
      const digits = (columns[i] ?? []).filter((c) => c.isDigit);
      const strips = digits
        .map((col) => stripRefs.current[`${step.num}-${col.id}`] ?? null)
        .filter((s): s is HTMLSpanElement => s !== null);
      return {
        el,
        btn,
        num,
        strips,
        hidden: digits.map((c) => c.hidden),
        targets: digits.map((c) => c.target),
      };
    });

    let active = -1;
    let anchors: number[] = stepState.map((_, i) => i / Math.max(1, stepState.length - 1));
    let currentPath: SVGPathElement = desktopPath;
    let currentIsMobile = false;
    let activeTl: gsap.core.Timeline | null = null;
    let isReduced = false;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const layout = () => {
      const path = currentPath;
      const svg = path.ownerSVGElement;
      if (svg === null) {
        return;
      }
      const sr = svg.getBoundingClientRect();
      const w = Math.max(1, Math.round(sr.width));
      const h = Math.max(1, Math.round(sr.height));
      const n = stepState.length;

      let d = "";
      if (currentIsMobile) {
        const ys = stepState.map((s) => {
          const r = (s.num ?? s.el ?? svg).getBoundingClientRect();
          return Math.round(r.top - sr.top + r.height / 2);
        });
        const firstY = ys[0] ?? 0;
        const lastY = ys[n - 1] ?? h;
        d = `M ${w / 2} ${firstY} L ${w / 2} ${lastY}`;
        anchors = stepState.map((_, i) => (n > 1 ? i / (n - 1) : 0.5));
      } else {
        d = `M 0 ${h / 2} L ${w} ${h / 2}`;
        anchors = stepState.map((s) => {
          const target = s.el ?? svg;
          const r = target.getBoundingClientRect();
          return gsap.utils.clamp(0, 1, (r.left - sr.left) / w);
        });
      }

      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      path.setAttribute("d", d);
      const ghost = currentIsMobile ? mobileGhostRef.current : desktopGhostRef.current;
      ghost?.setAttribute("d", d);

      const raw = MotionPathPlugin.getRawPath(path);
      MotionPathPlugin.cacheRawPathMeasurements(raw);
    };

    const setActive = (nextIdx: number) => {
      if (nextIdx === active) {
        return;
      }
      active = nextIdx;
      stepState.forEach((s, k) => {
        if (s.btn !== null) {
          if (k === nextIdx) s.btn.setAttribute("aria-current", "step");
          else s.btn.removeAttribute("aria-current");
        }
        const reached = k <= nextIdx;
        const opacity = k === nextIdx ? 1 : reached ? 0.8 : 0.55;
        if (s.el !== null) {
          if (isReduced) gsap.set(s.el, { opacity });
          else
            gsap.to(s.el, {
              opacity,
              duration: 0.4,
              ease: "annnimate",
              overwrite: true,
            });
        }
        s.strips.forEach((strip, dIdx) => {
          const yPercent = reached ? (s.targets[dIdx] ?? 0) : (s.hidden[dIdx] ?? 0);
          if (isReduced) {
            gsap.set(strip, { yPercent });
          } else {
            gsap.to(strip, {
              yPercent,
              duration: 0.55,
              delay: reached ? dIdx * 0.04 : 0,
              ease: "annnimate",
              overwrite: true,
              force3D: true,
            });
          }
        });
      });
    };

    const stepIndexAt = (progress: number): number => {
      if (progress <= 0) return 0;
      let idx = 0;
      anchors.forEach((a, i) => {
        if (progress >= a - 0.04) idx = i;
      });
      return idx;
    };

    scrollToStepRef.current = (idx: number) => {
      const st = activeTl?.scrollTrigger;
      const anchor = anchors[idx];
      if (!st || anchor === undefined) return;
      const top = st.start + (st.end - st.start) * Math.min(1, anchor + 0.02);
      window.scrollTo({ top, behavior: isReduced ? "auto" : "smooth" });
    };

    const parkInitial = (showAll: boolean) => {
      stepState.forEach((s, idx) => {
        const revealed = showAll || idx === 0;
        if (s.el !== null) gsap.set(s.el, { opacity: revealed ? 1 : 0.55 });
        s.strips.forEach((strip, dIdx) => {
          gsap.set(strip, {
            yPercent: revealed ? (s.targets[dIdx] ?? 0) : (s.hidden[dIdx] ?? 0),
          });
        });
      });
      active = showAll ? stepState.length - 1 : 0;
    };

    const mm = gsap.matchMedia();
    mm.add(
      {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        currentIsMobile = Boolean(context.conditions?.isMobile);
        isReduced = Boolean(context.conditions?.reduce);
        currentPath = currentIsMobile ? mobilePath : desktopPath;

        layout();

        if (isReduced) {
          parkInitial(true);
          gsap.set(currentPath, { drawSVG: "0% 100%" });
          return () => {
            gsap.set([desktopPath, mobilePath], {
              clearProps: "strokeDasharray,strokeDashoffset",
            });
          };
        }

        parkInitial(false);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rail,
            start: "top 78%",
            end: currentIsMobile ? "bottom 55%" : "bottom 42%",
            scrub: 0.45,
            invalidateOnRefresh: true,
            onRefreshInit: layout,
            onUpdate: (self) => setActive(stepIndexAt(self.progress)),
          },
        });
        tl.to(
          bead,
          {
            motionPath: {
              path: currentPath,
              align: currentPath,
              alignOrigin: [0.5, 0.5],
              autoRotate: false,
              start: 0,
              end: 1,
            },
            ease: "none",
            duration: 1,
            immediateRender: true,
          },
          0,
        ).fromTo(
          currentPath,
          { drawSVG: "0% 0%" },
          { drawSVG: "0% 100%", ease: "none", duration: 1 },
          0,
        );

        activeTl = tl;

        return () => {
          tl.scrollTrigger?.kill(true);
          tl.kill();
          activeTl = null;
          gsap.set(bead, { clearProps: "transform" });
          gsap.set([desktopPath, mobilePath], {
            clearProps: "strokeDasharray,strokeDashoffset",
          });
        };
      },
    );

    const onResize = () => {
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        layout();
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      scrollToStepRef.current = null;
      mm.revert();
    };
  }, [columns, labels.steps]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-16 pt-20 pb-12 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {labels.index} · {labels.eyebrow}
            </p>
            <TextReveal
              as="h2"
              id="process-heading"
              className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink"
            >
              {labels.title}
            </TextReveal>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink-body">
              {labels.subtitle}
            </p>
          </div>
          <Link
            href="/process"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-text hover:underline"
          >
            <span>{labels.cta}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-out-expo group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div ref={railRef} className="relative mt-12 pl-10 md:pl-0">
          <svg
            viewBox="0 0 1200 24"
            aria-hidden="true"
            focusable="false"
            className="hidden h-6 w-full overflow-visible md:block"
          >
            <path
              ref={desktopGhostRef}
              d="M 0 12 L 1200 12"
              fill="none"
              stroke="var(--color-rule)"
              strokeWidth="1"
            />
            <path
              ref={desktopPathRef}
              d="M 0 12 L 1200 12"
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <svg
            viewBox="0 0 24 400"
            aria-hidden="true"
            focusable="false"
            className="absolute top-0 left-0 h-full w-6 overflow-visible md:hidden"
          >
            <path
              ref={mobileGhostRef}
              d="M 12 0 L 12 400"
              fill="none"
              stroke="var(--color-rule)"
              strokeWidth="1"
            />
            <path
              ref={mobilePathRef}
              d="M 12 0 L 12 400"
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <span
            ref={beadRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-10 h-2.5 w-2.5 rounded-full bg-signal shadow-[0_0_0_4px_var(--color-canvas)] will-change-transform"
          />

          <ol className="grid grid-cols-1 gap-8 md:mt-5 md:grid-cols-4 md:gap-8">
            {labels.steps.map((step, idx) => (
              <li
                key={step.num}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className="relative"
              >
                <button
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => scrollToStepRef.current?.(idx)}
                  className="block w-full space-y-2 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
                >
                  <span
                    ref={(el) => {
                      numRefs.current[idx] = el;
                    }}
                    className="inline-flex h-[1em] items-center font-mono text-xs leading-none font-medium text-ink-muted tabular-nums"
                  >
                    {(columns[idx] ?? []).map((col) =>
                      col.isDigit ? (
                        <span
                          key={`${step.num}-${col.id}`}
                          className="relative inline-block h-[1em] w-[0.65em] overflow-clip align-baseline"
                        >
                          <span aria-hidden="true" className="invisible">
                            0
                          </span>
                          <span
                            ref={(el) => {
                              stripRefs.current[`${step.num}-${col.id}`] = el;
                            }}
                            className="absolute top-0 left-0 w-full will-change-transform"
                          >
                            {col.glyphs.map((glyph) => (
                              <span key={glyph} className="block h-[1em] text-center leading-none">
                                {glyph}
                              </span>
                            ))}
                          </span>
                        </span>
                      ) : (
                        <span key={`${step.num}-${col.id}`}>{col.ch}</span>
                      ),
                    )}
                  </span>
                  <h3 className="text-lg font-medium tracking-[-0.015em] text-ink">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-body">{step.desc}</p>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export { ProcessTimeline };
