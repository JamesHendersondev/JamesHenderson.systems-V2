"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { Draggable, ensureGsapPlugins, gsap } from "@/lib/gsap";

export interface CloudTag {
  readonly label: string;
  readonly tone?: "ink" | "outline" | "signal";
}

interface MagneticTagCloudProps {
  readonly tags: readonly CloudTag[];
  readonly className?: string;
}

interface DragSource {
  readonly x: number;
  readonly y: number;
}

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  a: number;
  va: number;
  hx: number;
  hy: number;
  ha: number;
  rx: number;
  ry: number;
  w: number;
  h: number;
  ew: number;
  eh: number;
  hw: number;
  hh: number;
  tone: string;
  inertia: number;
  held: boolean;
  magnet: boolean;
  src: DragSource | null;
}

const GAP = 8;
const MAX_ROWS = 2;
const HOVER_RADIUS = 84;
const HOVER_FORCE = 5;
const SWEEP_MIX = 0.7;
const REPEL_RADIUS = 96;
const REPEL_STRENGTH = 48;
const STIFFNESS = 180;
const DAMPING = 0.42;
const SPRING_C = 2 * DAMPING * Math.sqrt(STIFFNESS);
const FLY_K = STIFFNESS * 0.3;
const FLY_C = 2 * DAMPING * Math.sqrt(FLY_K);
const OVERSHOOT_BRAKE = 0.06;
const PUSH_K = REPEL_STRENGTH * STIFFNESS;
const SPIN_SCALE = 0.12;
const MAX_ROT = 0.42;
const COLLIDE_K = 2800;
const CONTACT_DAMP = 26;
const SUBSTEPS = 3;
const MAX_FRAME_DT = 1 / 30;
const MAX_SPEED = 2600;
const VEL_SMOOTH = 0.35;
const RETURN_DIST = 24;
const WALL_BOUNCE = 0.45;
const REST_SPEED = 2;
const REST_SPIN = 0.02;
const REST_DIST = 0.5;
const REST_FRAMES = 8;
const RAD_TO_DEG = 180 / Math.PI;

const clampNum = (v: number, min: number, max: number): number => Math.max(min, Math.min(max, v));

const seeded = (seed: number): (() => number) => {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffle = <T,>(list: T[], rand: () => number): T[] => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const a = list[i];
    const b = list[j];
    if (a !== undefined && b !== undefined) {
      list[i] = b;
      list[j] = a;
    }
  }
  return list;
};

const TONE_CLASS: Readonly<Record<"ink" | "outline" | "signal", string>> = {
  ink: "bg-ink text-canvas",
  outline: "border border-rule bg-surface text-ink",
  signal: "bg-signal text-canvas",
};

export const MagneticTagCloud = ({ tags, className }: MagneticTagCloudProps) => {
  const wrapRef = useRef<HTMLUListElement | null>(null);
  const tagRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const container = wrapRef.current;
    const tagEls = tagRefs.current.slice(0, tags.length);
    if (container === null || tagEls.length === 0 || tagEls.some((el) => el === null)) {
      return;
    }

    ensureGsapPlugins();

    const validEls = tagEls.filter((el): el is HTMLLIElement => el !== null);
    const n = validEls.length;
    const bodies: Body[] = validEls.map((_, i) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      a: 0,
      va: 0,
      hx: 0,
      hy: 0,
      ha: 0,
      rx: 0,
      ry: 0,
      w: 0,
      h: 0,
      ew: 0,
      eh: 0,
      hw: 0,
      hh: 0,
      tone: tags[i]?.tone ?? "outline",
      inertia: 1,
      held: false,
      magnet: false,
      src: null,
    }));

    const setX = validEls.map((el) => gsap.quickSetter(el, "x", "px"));
    const setY = validEls.map((el) => gsap.quickSetter(el, "y", "px"));
    const setRot = validEls.map((el) => gsap.quickSetter(el, "rotation", "deg"));
    const restPad = new Float32Array(n * n);

    const g = { ux: 0, uy: 0, gap: 0 };
    const wall = { a: 0, b: 0 };
    const cursor = { on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0 };
    const acc = { fx: 0, fy: 0, t: 0 };
    const cp = { x: 0, y: 0 };

    let awake = false;
    let restFrames = 0;
    let reduced = false;
    let draggables: Draggable[] = [];
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    let alive = true;

    const gapBetween = (
      ax: number,
      ay: number,
      aw: number,
      ah: number,
      bx: number,
      by: number,
      bw: number,
      bh: number,
    ) => {
      const dx = bx - ax;
      const dy = by - ay;
      const gx = Math.abs(dx) - (aw + bw) / 2;
      const gy = Math.abs(dy) - (ah + bh) / 2;
      const sx = dx < 0 ? -1 : 1;
      const sy = dy < 0 ? -1 : 1;
      if (gx > 0 && gy > 0) {
        g.gap = Math.sqrt(gx * gx + gy * gy);
        g.ux = (sx * gx) / g.gap;
        g.uy = (sy * gy) / g.gap;
      } else if (gx > gy) {
        g.gap = gx;
        g.ux = sx;
        g.uy = 0;
      } else {
        g.gap = gy;
        g.ux = 0;
        g.uy = sy;
      }
    };

    const spinFrom = (b: Body, px: number, py: number, fx: number, fy: number): number =>
      (((px - b.x) * fy - (py - b.y) * fx) / b.inertia) * SPIN_SCALE;

    const contactPoint = (b: Body, o: Body) => {
      if (g.uy === 0) {
        cp.x = b.x - (g.ux * b.ew) / 2;
        cp.y =
          (Math.max(b.y - b.eh / 2, o.y - o.eh / 2) + Math.min(b.y + b.eh / 2, o.y + o.eh / 2)) / 2;
      } else if (g.ux === 0) {
        cp.y = b.y - (g.uy * b.eh) / 2;
        cp.x =
          (Math.max(b.x - b.ew / 2, o.x - o.ew / 2) + Math.min(b.x + b.ew / 2, o.x + o.ew / 2)) / 2;
      } else {
        cp.x = b.x - (Math.sign(g.ux) * b.ew) / 2;
        cp.y = b.y - (Math.sign(g.uy) * b.eh) / 2;
      }
    };

    const rowLayout = (maxW: number, seed: number, rowCount: number) => {
      const rand = seeded(seed);
      const rows: { items: number[]; w: number; h: number }[] = Array.from(
        { length: rowCount },
        () => ({ items: [], w: -GAP, h: 0 }),
      );
      const order = bodies
        .map((b, i) => ({ i, k: b.hw * (0.8 + rand() * 0.4) }))
        .slice()
        .sort((p: { i: number; k: number }, q: { i: number; k: number }) => q.k - p.k);

      for (const entry of order) {
        let best = rows[0];
        if (!best) continue;
        for (const r of rows) {
          if (r.w < best.w) best = r;
        }
        const b = bodies[entry.i];
        if (!b) continue;
        best.items.push(entry.i);
        best.w += b.hw + GAP;
        best.h = Math.max(best.h, b.hh);
      }

      const used = shuffle(
        rows.filter((r) => r.items.length > 0),
        rand,
      );
      let totalH = -GAP;
      let widest = 0;
      for (const r of used) {
        totalH += r.h + GAP;
        widest = Math.max(widest, r.w);
      }

      const pts = bodies.map(() => ({ x: 0, y: 0 }));
      let y = -totalH / 2;
      for (const r of used) {
        shuffle(r.items, rand);
        const room = Math.max(0, maxW - r.w / 2);
        let x = -r.w / 2 + (rand() * 2 - 1) * Math.min(28, room);
        for (const idx of r.items) {
          const b = bodies[idx];
          const pt = pts[idx];
          if (!b || !pt) continue;
          pt.x = x + b.hw / 2;
          pt.y = y + r.h / 2;
          x += b.hw + GAP;
        }
        y += r.h + GAP;
      }
      return { pts, widest };
    };

    const render = () => {
      for (let i = 0; i < n; i++) {
        const b = bodies[i];
        const sx = setX[i];
        const sy = setY[i];
        const sr = setRot[i];
        if (b && sx && sy && sr) {
          sx(b.x);
          sy(b.y);
          sr(b.a * RAD_TO_DEG);
        }
      }
    };

    const sleep = () => {
      awake = false;
      gsap.ticker.remove(tick);
    };

    const measure = () => {
      wall.a = container.clientWidth / 2;
      wall.b = container.clientHeight / 2;
      for (let i = 0; i < n; i++) {
        const b = bodies[i];
        const el = validEls[i];
        if (!b || !el) continue;
        b.w = el.offsetWidth;
        b.h = el.offsetHeight;
        b.ew = b.w;
        b.eh = b.h;
        b.inertia = Math.max(1, (b.w * b.w + b.h * b.h) / 12);
        const c = Math.abs(Math.cos(b.ha));
        const s = Math.abs(Math.sin(b.ha));
        b.hw = b.w * c + b.h * s;
        b.hh = b.w * s + b.h * c;
      }
      return Math.max(120, wall.a - 16);
    };

    const relayout = () => {
      const tilt = seeded(8);
      for (const b of bodies) {
        b.ha = (tilt() * 2 - 1) * 0.1;
      }
      container.dataset.live = "true";
      const halfW = measure();
      const rowCount = Math.min(n, wall.a < 280 ? 4 : MAX_ROWS);
      let bestPts: { x: number; y: number }[] = bodies.map(() => ({
        x: 0,
        y: 0,
      }));
      let bestScore = Number.POSITIVE_INFINITY;

      for (let t = 0; t < 16; t++) {
        const candidate = rowLayout(halfW, 7 + t * 101, rowCount);
        let clashes = 0;
        for (let i = 0; i < n; i++) {
          for (let j = i + 1; j < n; j++) {
            const bi = bodies[i];
            const bj = bodies[j];
            const pi = candidate.pts[i];
            const pj = candidate.pts[j];
            if (!bi || !bj || !pi || !pj || bi.tone !== bj.tone || bi.tone === "outline") continue;
            gapBetween(pi.x, pi.y, bi.hw, bi.hh, pj.x, pj.y, bj.hw, bj.hh);
            if (g.gap < GAP + 12) clashes += 1;
          }
        }
        const score = clashes * 1e6 + candidate.widest;
        if (score < bestScore) {
          bestScore = score;
          bestPts = candidate.pts;
        }
      }

      cursor.on = false;
      for (let i = 0; i < n; i++) {
        const b = bodies[i];
        const pt = bestPts[i];
        const el = validEls[i];
        if (!b || !pt || !el) continue;
        b.hx = pt.x;
        b.hy = pt.y;
        if (b.held) continue;
        b.x = b.hx;
        b.y = b.hy;
        b.vx = 0;
        b.vy = 0;
        b.a = b.ha;
        b.va = 0;
        b.rx = 0;
        b.ry = 0;
        b.magnet = false;
        el.style.zIndex = "";
      }

      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const bi = bodies[i];
          const bj = bodies[j];
          if (!bi || !bj) continue;
          gapBetween(bi.hx, bi.hy, bi.hw, bi.hh, bj.hx, bj.hy, bj.hw, bj.hh);
          const pad = Math.min(4, g.gap - 0.5);
          restPad[i * n + j] = pad;
          restPad[j * n + i] = pad;
        }
      }
      render();
      if (!bodies.some((b) => b.held || b.magnet)) sleep();
    };

    const stepPhysics = (dt: number) => {
      for (const b of bodies) {
        const c = Math.abs(Math.cos(b.a));
        const s = Math.abs(Math.sin(b.a));
        b.ew = b.w * c + b.h * s;
        b.eh = b.w * s + b.h * c;
      }

      for (let i = 0; i < n; i++) {
        const b = bodies[i];
        if (!b) continue;
        acc.t = -STIFFNESS * (b.a - b.ha) - SPRING_C * b.va;
        if (b.held) {
          b.va += acc.t * dt;
          continue;
        }
        const dx = b.x - b.hx;
        const dy = b.y - b.hy;
        const away = dx * b.vx + dy * b.vy > 0;
        const overshoot = away && dx * b.rx + dy * b.ry < 0;
        const k = b.magnet && away && !overshoot ? FLY_K : STIFFNESS;
        const c = b.magnet && away && !overshoot ? FLY_C : SPRING_C;
        acc.fx = -k * dx - c * b.vx;
        acc.fy = -k * dy - c * b.vy;
        if (overshoot) {
          const speed = Math.hypot(b.vx, b.vy);
          acc.fx -= OVERSHOOT_BRAKE * b.vx * speed;
          acc.fy -= OVERSHOOT_BRAKE * b.vy * speed;
        }
        if (!away) {
          const d = Math.hypot(dx, dy);
          if (d > 1) {
            b.rx = dx / d;
            b.ry = dy / d;
          }
        }

        if (cursor.on) {
          const cSpeed = Math.hypot(cursor.vx, cursor.vy);
          if (cSpeed >= 1) {
            const px = clampNum(cursor.x, b.x - b.ew / 2, b.x + b.ew / 2);
            const py = clampNum(cursor.y, b.y - b.eh / 2, b.y + b.eh / 2);
            const d = Math.hypot(px - cursor.x, py - cursor.y);
            if (d < HOVER_RADIUS) {
              const rl = Math.hypot(b.x - cursor.x, b.y - cursor.y) || 1;
              const rx = (b.x - cursor.x) / rl + (cursor.vx / cSpeed) * SWEEP_MIX;
              const ry = (b.y - cursor.y) / rl + (cursor.vy / cSpeed) * SWEEP_MIX;
              const dl = Math.hypot(rx, ry) || 1;
              const falloff = (1 - d / HOVER_RADIUS) ** 2;
              const f = HOVER_FORCE * cSpeed * falloff;
              const fx = (rx / dl) * f;
              const fy = (ry / dl) * f;
              acc.fx += fx;
              acc.fy += fy;
              acc.t += spinFrom(b, px, py, fx, fy);
              b.rx = 0;
              b.ry = 0;
            }
          }
        }

        if (!b.magnet) {
          for (let j = 0; j < n; j++) {
            const o = bodies[j];
            if (j === i || !o) continue;
            gapBetween(o.x, o.y, o.ew, o.eh, b.x, b.y, b.ew, b.eh);
            let f = 0;
            if (o.held || o.magnet) {
              if (g.gap >= REPEL_RADIUS) continue;
              f = PUSH_K * (1 - Math.max(0, g.gap) / REPEL_RADIUS) ** 2;
            } else {
              const pad = restPad[i * n + j] ?? 0;
              if (g.gap >= pad) continue;
              const closing = Math.min(0, (b.vx - o.vx) * g.ux + (b.vy - o.vy) * g.uy);
              f = (pad - g.gap) * COLLIDE_K - closing * CONTACT_DAMP;
            }
            acc.fx += g.ux * f;
            acc.fy += g.uy * f;
            contactPoint(b, o);
            acc.t += spinFrom(b, cp.x, cp.y, g.ux * f, g.uy * f);
          }
        }
        b.vx += acc.fx * dt;
        b.vy += acc.fy * dt;
        b.va += acc.t * dt;
      }

      for (const b of bodies) {
        b.a += b.va * dt;
        if (b.a > MAX_ROT || b.a < -MAX_ROT) {
          b.a = clampNum(b.a, -MAX_ROT, MAX_ROT);
          b.va *= -WALL_BOUNCE;
        }
        if (b.held) continue;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        const lx = Math.max(0, wall.a - b.ew / 2);
        const ly = Math.max(0, wall.b - b.eh / 2);
        if (b.x > lx || b.x < -lx) {
          b.x = clampNum(b.x, -lx, lx);
          b.vx *= -WALL_BOUNCE;
        }
        if (b.y > ly || b.y < -ly) {
          b.y = clampNum(b.y, -ly, ly);
          b.vy *= -WALL_BOUNCE;
        }
      }
    };

    const tick = (_time: number, deltaMs: number) => {
      const frameDt = Math.min(deltaMs / 1000, MAX_FRAME_DT);
      if (frameDt <= 0) return;

      for (const b of bodies) {
        if (!b.held || b.src === null) continue;
        b.vx += ((b.src.x - b.x) / frameDt - b.vx) * VEL_SMOOTH;
        b.vy += ((b.src.y - b.y) / frameDt - b.vy) * VEL_SMOOTH;
        b.x = b.src.x;
        b.y = b.src.y;
      }

      const dt = frameDt / SUBSTEPS;
      for (let s = 0; s < SUBSTEPS; s++) stepPhysics(dt);

      const decay = Math.exp(-14 * frameDt);
      cursor.vx *= decay;
      cursor.vy *= decay;

      for (let i = 0; i < n; i++) {
        const b = bodies[i];
        const el = validEls[i];
        if (!b || !el || !b.magnet) continue;
        const dx = b.x - b.hx;
        const dy = b.y - b.hy;
        if (dx * dx + dy * dy <= RETURN_DIST * RETURN_DIST && dx * b.vx + dy * b.vy <= 0) {
          b.magnet = false;
          el.style.zIndex = "";
        }
      }

      const still =
        !bodies.some((b) => b.held || b.magnet) &&
        Math.hypot(cursor.vx, cursor.vy) <= 1 &&
        bodies.every((b) => Math.hypot(b.vx, b.vy) < REST_SPEED && Math.abs(b.va) < REST_SPIN);

      restFrames = still ? restFrames + 1 : 0;
      if (restFrames >= REST_FRAMES) {
        for (const b of bodies) {
          b.vx = 0;
          b.vy = 0;
          b.va = 0;
          if (Math.abs(b.x - b.hx) < REST_DIST && Math.abs(b.y - b.hy) < REST_DIST) {
            b.x = b.hx;
            b.y = b.hy;
          }
          if (Math.abs(b.a - b.ha) < REST_SPIN) b.a = b.ha;
        }
        render();
        sleep();
        return;
      }
      render();
    };

    const wake = () => {
      restFrames = 0;
      if (awake) return;
      awake = true;
      for (const b of bodies) {
        if (b.held && b.src !== null) {
          b.x = b.src.x;
          b.y = b.src.y;
        }
      }
      gsap.ticker.add(tick);
    };

    const grab = (i: number, src: DragSource) => {
      const b = bodies[i];
      const el = validEls[i];
      if (!b || !el) return;
      b.held = true;
      b.src = src;
      b.magnet = false;
      b.vx = 0;
      b.vy = 0;
      el.style.zIndex = "3";
      gsap.to(el, {
        scale: 1.06,
        duration: 0.35,
        ease: "annnimate",
        overwrite: "auto",
      });
      wake();
    };

    const release = (i: number) => {
      const b = bodies[i];
      const el = validEls[i];
      if (!b || !el) return;
      b.held = false;
      b.src = null;
      b.magnet = true;
      const speed = Math.hypot(b.vx, b.vy);
      if (speed > MAX_SPEED) {
        b.vx *= MAX_SPEED / speed;
        b.vy *= MAX_SPEED / speed;
      }
      el.style.zIndex = "2";
      gsap.to(el, {
        scale: 1,
        duration: 0.35,
        ease: "annnimate",
        overwrite: "auto",
      });
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      if (cursor.on) {
        const dt = Math.max(0.004, (e.timeStamp - cursor.t) / 1000);
        let vx = (x - cursor.x) / dt;
        let vy = (y - cursor.y) / dt;
        const s = Math.hypot(vx, vy);
        if (s > 3600) {
          vx *= 3600 / s;
          vy *= 3600 / s;
        }
        cursor.vx += (vx - cursor.vx) * 0.5;
        cursor.vy += (vy - cursor.vy) * 0.5;
      }
      cursor.on = true;
      cursor.x = x;
      cursor.y = y;
      cursor.t = e.timeStamp;
      wake();
    };

    const onPointerLeave = () => {
      cursor.on = false;
      cursor.vx = 0;
      cursor.vy = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(() => {
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(relayout, 150);
    });
    ro.observe(container);

    gsap.set(validEls, { xPercent: -50, yPercent: -50, force3D: true });
    relayout();

    draggables = validEls.flatMap((el, i) => {
      let dragRef: Draggable | undefined;
      const created = Draggable.create(el, {
        type: "x,y",
        bounds: container,
        allowContextMenu: true,
        zIndexBoost: false,
        cursor: "grab",
        activeCursor: "grabbing",
        onPress: () => {
          if (dragRef !== undefined) grab(i, dragRef);
        },
        onRelease: () => {
          const b = bodies[i];
          if (b && dragRef !== undefined && b.held && b.src === dragRef) release(i);
        },
      });
      dragRef = created[0];
      return created;
    });

    if (document.fonts !== undefined) {
      void document.fonts.ready.then(() => {
        if (alive) relayout();
      });
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      reduced = true;
      for (const d of draggables) d.disable();
      relayout();
      return () => {
        reduced = false;
        for (const d of draggables) d.enable();
      };
    });

    return () => {
      alive = false;
      sleep();
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      mm.revert();
      for (const d of draggables) d.kill();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      gsap.set(validEls, { clearProps: "all" });
      delete container.dataset.live;
    };
  }, [tags]);

  return (
    <ul
      ref={wrapRef}
      aria-label="Core stack"
      className={cn(
        "group/cloud relative m-0 flex min-h-60 w-full list-none flex-wrap items-center justify-center gap-2 overflow-hidden p-0 py-6 sm:min-h-44",
        className,
      )}
    >
      {tags.map((tag, i) => (
        <li
          key={tag.label}
          ref={(el) => {
            tagRefs.current[i] = el;
          }}
          translate="no"
          className={cn(
            "inline-flex h-8.5 shrink-0 cursor-grab items-center rounded-full px-3 font-mono text-xs font-medium whitespace-nowrap select-none group-data-[live=true]/cloud:absolute group-data-[live=true]/cloud:top-1/2 group-data-[live=true]/cloud:left-1/2 sm:h-10 sm:px-4",
            TONE_CLASS[tag.tone ?? "outline"],
          )}
        >
          {tag.label}
        </li>
      ))}
    </ul>
  );
};
