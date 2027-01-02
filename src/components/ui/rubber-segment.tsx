"use client";

import { animate, m, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import {
  type KeyboardEvent,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";

export interface RubberSegmentItem {
  readonly value: string;
  readonly label: string;
  readonly icon?: ReactNode;
}

export interface RubberSegmentProps {
  readonly items: readonly (string | RubberSegmentItem)[];
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onChange?: (value: string, index: number) => void;
  readonly equalSlots?: boolean;
  readonly stretch?: number;
  readonly squash?: number;
  readonly speed?: number;
  readonly glide?: number;
  readonly draggable?: boolean;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly "aria-label"?: string;
}

interface SlotRect {
  l: number;
  r: number;
}

interface DragSession {
  id: number;
  x0: number;
  slot: number;
  onThumb: boolean;
  live: boolean;
  offset: number;
  w: number;
  hist: [number, number][];
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SPRING_UI = { type: "spring" as const, duration: 0.3, bounce: 0 };
const SPRING_MOMENTUM = { type: "spring" as const, duration: 0.4, bounce: 0.2 };
const SPRING_RELAX = { type: "spring" as const, duration: 0.16, bounce: 0 };
const DILATE = 0.19;
const HANDOFF = 0.105;
const FLICK = 110;
const MAX_VELOCITY = 2000;
const DEADZONE = 4;
const SLOP = 10;
const RUBBER = 0.55;

const clampVal = (val: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, val));

const rubberVal = (over: number, dim: number): number =>
  (over * dim * RUBBER) / (dim + RUBBER * Math.abs(over));

const projectVal = (v: number, glide: number): number => {
  const d = 1 - 0.1 * 0.05 ** (glide / 100);
  return ((v / 1000) * d) / (1 - d);
};

const velocityOfHist = (hist: [number, number][], now: number): number => {
  const recent = hist.filter(([t]) => now - t <= 100);
  if (recent.length < 2) return 0;
  const first = recent[0];
  const last = recent[recent.length - 1];
  if (first === undefined || last === undefined) return 0;
  const [t0, x0] = first;
  const [t1, x1] = last;
  return t1 - t0 >= 8 ? ((x1 - x0) / (t1 - t0)) * 1000 : 0;
};

const nearestSlotIdx = (slots: readonly SlotRect[], x: number): number => {
  let best = 0;
  for (let i = 1; i < slots.length; i++) {
    const curr = slots[i];
    const prev = slots[best];
    if (curr === undefined || prev === undefined) continue;
    if (Math.abs((curr.l + curr.r) / 2 - x) < Math.abs((prev.l + prev.r) / 2 - x)) {
      best = i;
    }
  }
  return best;
};

const RubberSegment = ({
  items,
  value,
  defaultValue,
  onChange,
  equalSlots = false,
  stretch = 100,
  squash = 3,
  speed = 1,
  glide = 75,
  draggable = true,
  disabled = false,
  className = "",
  "aria-label": ariaLabel = "Segmented control",
}: RubberSegmentProps) => {
  const list = items.map((item) =>
    typeof item === "string" ? { value: item, label: item } : item,
  );
  const [inner, setInner] = useState<string>(defaultValue ?? "");
  const current = value !== undefined ? value : inner;

  const rawIndex = list.findIndex((item) => item.value === current);
  const hasSelection = rawIndex >= 0;
  const index = rawIndex;
  const reduce = Boolean(useReducedMotion());

  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const slots = useRef<SlotRect[]>([]);
  const box = useRef<DOMRect | null>(null);
  const committed = useRef(index);
  const handoff = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef<DragSession | null>(null);
  const gen = useRef(0);

  const edgeL = useMotionValue(0);
  const edgeR = useMotionValue(0);
  const innerW = useMotionValue(0);

  const clipPath = useTransform(() => {
    const l = Math.max(0, edgeL.get());
    const r = Math.max(0, innerW.get() - edgeR.get());
    return `inset(0 ${r}px 0 ${l}px round 9999px)`;
  });

  const tScale = (seconds: number) => seconds / speed;

  const jumpTo = useCallback(
    (i: number) => {
      if (i < 0) return;
      const s = slots.current[i];
      if (!s) return;
      if (handoff.current !== null) clearTimeout(handoff.current);
      gen.current += 1;
      edgeL.jump(s.l);
      edgeR.jump(s.r);
    },
    [edgeL, edgeR],
  );

  const layoutSig = `${equalSlots ? "1" : "0"}:${list.length}:${JSON.stringify(
    list.map((item) => [item.value, item.label]),
  )}`;

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const count = Number(layoutSig.split(":", 2)[1] ?? 0);

    const measure = () => {
      const rect = track.getBoundingClientRect();
      box.current = rect;
      slots.current = Array.from({ length: count }, (_, i) => {
        const el = itemRefs.current[i];
        if (!el) return { l: 0, r: 0 };
        const r = el.getBoundingClientRect();
        return { l: r.left - rect.left - 3, r: r.right - rect.left - 3 };
      });
      innerW.set(rect.width - 6);
      if (committed.current >= 0) {
        jumpTo(committed.current);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts) {
      void document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [layoutSig, innerW, jumpTo]);

  useEffect(() => {
    if (!drag.current && committed.current !== index) {
      committed.current = index;
      if (index >= 0) {
        jumpTo(index);
      }
    }
  }, [index, jumpTo]);

  useEffect(
    () => () => {
      if (handoff.current !== null) clearTimeout(handoff.current);
      edgeL.stop();
      edgeR.stop();
    },
    [edgeL, edgeR],
  );

  const commit = (i: number) => {
    committed.current = i;
    const item = list[i];
    if (item === undefined) return;
    if (i !== index) {
      if (value === undefined) setInner(item.value);
      onChange?.(item.value, i);
    }
  };

  const land = (to: number, v: number | null, flick: boolean, withSquash: boolean) => {
    if (to < 0) return;
    const b = slots.current[to];
    if (!b) return;
    const g = ++gen.current;
    const dir = Math.sign((b.l + b.r) / 2 - (edgeL.get() + edgeR.get()) / 2) || 1;
    const [lead, leadTo, trail, trailTo] =
      dir > 0 ? [edgeR, b.r, edgeL, b.l] : [edgeL, b.l, edgeR, b.r];
    const velocityFor = (mv: typeof edgeL) =>
      clampVal(v === null ? mv.getVelocity() : v, -MAX_VELOCITY, MAX_VELOCITY);

    animate(lead, leadTo, {
      ...(flick ? SPRING_MOMENTUM : SPRING_UI),
      duration: tScale(flick ? 0.4 : 0.3),
      velocity: velocityFor(lead),
    });

    const trailVelocity = velocityFor(trail);
    if (!withSquash || squash <= 0) {
      animate(trail, trailTo, {
        ...SPRING_UI,
        duration: tScale(0.3),
        velocity: trailVelocity,
      });
      return;
    }

    void animate(trail, trailTo + dir * squash, {
      ...SPRING_UI,
      duration: tScale(0.3),
      velocity: trailVelocity,
    }).then(() => {
      if (gen.current === g) {
        animate(trail, trailTo, { ...SPRING_RELAX, duration: tScale(0.16) });
      }
    });
  };

  const travel = (from: number, to: number) => {
    if (from < 0) {
      jumpTo(to);
      return;
    }
    const a = slots.current[from];
    const b = slots.current[to];
    if (!a || !b) return;
    if (handoff.current !== null) clearTimeout(handoff.current);
    gen.current += 1;
    if (reduce) {
      edgeL.jump(b.l);
      edgeR.jump(b.r);
      return;
    }
    const u = stretch / (100 * Math.sqrt(Math.abs(to - from) || 1));
    const tween = { duration: tScale(DILATE), ease: EASE_OUT };
    animate(edgeL, b.l + (Math.min(a.l, b.l) - b.l) * u, tween);
    animate(edgeR, b.r + (Math.max(a.r, b.r) - b.r) * u, tween);
    handoff.current = setTimeout(() => land(to, null, false, true), tScale(HANDOFF) * 1000);
  };

  const localX = (clientX: number) => clientX - (box.current ? box.current.left : 0) - 3;

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>, i: number) => {
    if (disabled || drag.current || e.button !== 0) return;
    box.current = trackRef.current ? trackRef.current.getBoundingClientRect() : null;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Best-effort capture
    }
    const x = localX(e.clientX);
    const onThumb = hasSelection && draggable && x >= edgeL.get() && x <= edgeR.get();
    drag.current = {
      id: e.pointerId,
      x0: x,
      slot: i,
      onThumb,
      live: false,
      offset: 0,
      w: 0,
      hist: [[e.timeStamp, x]],
    };
    if (onThumb) {
      if (handoff.current !== null) clearTimeout(handoff.current);
      gen.current += 1;
      edgeL.stop();
      edgeR.stop();
    } else if (!reduce) {
      e.currentTarget.dataset.pressed = "";
    }
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id || !d.onThumb) return;
    const x = localX(e.clientX);
    d.hist.push([e.timeStamp, x]);
    if (d.hist.length > 8) d.hist.shift();
    if (!d.live) {
      if (Math.abs(x - d.x0) < DEADZONE) return;
      d.live = true;
      d.offset = d.x0 - edgeL.get();
      d.w = edgeR.get() - edgeL.get();
      if (trackRef.current) trackRef.current.dataset.held = "";
    }
    const width = innerW.get();
    const l = x - d.offset;
    const maxL = width - d.w;
    if (reduce) {
      const c = clampVal(l, 0, maxL);
      edgeL.set(c);
      edgeR.set(c + d.w);
    } else if (l < 0) {
      edgeL.set(0);
      edgeR.set(d.w - rubberVal(-l, d.w));
    } else if (l > maxL) {
      edgeR.set(width);
      edgeL.set(maxL + rubberVal(l - maxL, d.w));
    } else {
      edgeL.set(l);
      edgeR.set(l + d.w);
    }
  };

  const release = () => {
    const d = drag.current;
    drag.current = null;
    if (trackRef.current) delete trackRef.current.dataset.held;
    if (d) {
      const el = itemRefs.current[d.slot];
      if (el) delete el.dataset.pressed;
    }
    return d;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    release();
    const x = localX(e.clientX);
    if (!d.live) {
      if (Math.abs(x - d.x0) <= SLOP && d.slot !== committed.current) {
        const from = committed.current;
        commit(d.slot);
        if (from >= 0) {
          travel(from, d.slot);
        } else {
          jumpTo(d.slot);
        }
      } else if (d.onThumb && committed.current >= 0) {
        if (reduce) jumpTo(committed.current);
        else land(committed.current, null, false, false);
      }
      return;
    }
    const v = velocityOfHist(d.hist, e.timeStamp);
    const flick = Math.abs(v) > FLICK;
    let to = nearestSlotIdx(slots.current, (edgeL.get() + edgeR.get()) / 2 + projectVal(v, glide));
    if (flick && to === committed.current) {
      to = clampVal(to + Math.sign(v), 0, list.length - 1);
    }
    commit(to);
    if (reduce) jumpTo(to);
    else land(to, v, flick, flick);
  };

  const handlePointerCancel = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    release();
    if (!d.onThumb || committed.current < 0) return;
    if (reduce) jumpTo(committed.current);
    else land(committed.current, null, false, false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const last = list.length - 1;
    let next: number | null = null;
    const currentIndex = index >= 0 ? index : 0;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = clampVal(currentIndex + 1, 0, last);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = clampVal(currentIndex - 1, 0, last);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    if (next === index) return;
    const from = committed.current;
    commit(next);
    if (from >= 0) {
      travel(from, next);
    } else {
      jumpTo(next);
    }
    itemRefs.current[next]?.focus();
  };

  return (
    <fieldset
      aria-label={ariaLabel}
      disabled={disabled}
      className="m-0 inline-block max-w-full min-w-0 border-0 p-0 align-middle"
    >
      <div
        ref={trackRef}
        data-equal={equalSlots ? "" : undefined}
        data-draggable={draggable && !disabled ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        className={cn("rubber-segment", className)}
      >
        {list.map((item, i) => (
          <button
            key={item.value}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            type="button"
            aria-pressed={hasSelection && i === index}
            tabIndex={hasSelection ? (i === index ? 0 : -1) : i === 0 ? 0 : -1}
            disabled={disabled}
            className="rubber-segment__item"
            onPointerDown={(e) => handlePointerDown(e, i)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onLostPointerCapture={handlePointerCancel}
            onKeyDown={handleKeyDown}
            onClick={(e) => {
              if (e.detail !== 0 || (hasSelection && i === index)) return;
              const from = committed.current;
              commit(i);
              if (from >= 0) {
                travel(from, i);
              } else {
                jumpTo(i);
              }
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}

        <m.div
          className="rubber-segment__thumb"
          aria-hidden="true"
          style={{
            clipPath,
            opacity: hasSelection ? 1 : 0,
            transition: "opacity 160ms cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          {list.map((item) => (
            <span key={item.value} className="rubber-segment__item rubber-segment__copy">
              {item.icon}
              <span>{item.label}</span>
            </span>
          ))}
        </m.div>
      </div>
    </fieldset>
  );
};

export { RubberSegment };
