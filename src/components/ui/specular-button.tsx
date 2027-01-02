"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface SpecularButtonLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly dataCursor?: string;
}

const PAD = 20;

const VERTEX_SRC = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT_SRC = `#version 300 es
precision highp float;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform float uPx;
uniform float uSpot;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uIntensity;
out vec4 outColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float loopPosition(vec2 p, vec2 b, float r) {
  vec2 inner = b - r;
  float arc = 1.5707963 * r;
  float quarter = inner.x + inner.y + arc;
  vec2 a = abs(p);
  vec2 q = a - inner;
  float s = q.x > 0.0 && q.y > 0.0
    ? inner.y + atan(q.y, q.x) * r
    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / max(4.0 * quarter, 0.0001);
}

float lobe(float pos, float center) {
  float gap = abs(fract(pos - center + 0.5) - 0.5);
  return 1.0 - smoothstep(0.03, 0.13, gap);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = roundedBox(p, uHalf, uRadius);
  float pos = loopPosition(p, uHalf, uRadius);
  float streak = lobe(pos, uSpot) + lobe(pos, uSpot + 0.5) * 0.4;
  float width = max(1.4 * uPx, 0.5);
  float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float light = clamp(band * streak * uIntensity, 0.0, 1.0);
  vec4 base = vec4(uBaseColor, 1.0) * hair * 0.45;
  outColor = vec4(uLineColor, 1.0) * light + base * (1.0 - light);
}`;

const wrap01 = (v: number): number => v - Math.floor(v);

const loopPos = (x: number, y: number, halfX: number, halfY: number, r: number): number => {
  const innerX = halfX - r;
  const innerY = halfY - r;
  const arc = (Math.PI / 2) * r;
  const quarter = innerX + innerY + arc;
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  const qx = ax - innerX;
  const qy = ay - innerY;
  let s = 0;
  if (qx > 0 && qy > 0) s = innerY + Math.atan2(qy, qx) * r;
  else if (qx > qy) s = Math.min(ay, innerY);
  else s = innerY + arc + innerX - Math.min(ax, innerX);
  if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
  else if (y < 0) s = 4 * quarter - s;
  return wrap01(s / Math.max(4 * quarter, 0.0001));
};

const SpecularButtonLink = ({ href, children, className, dataCursor }: SpecularButtonLinkProps) => {
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const anchor = anchorRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (anchor === null || canvas === null || gl === null || gl === undefined) {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return;
    }

    const compile = (type: number, source: string): WebGLShader | null => {
      const sh = gl.createShader(type);
      if (sh === null) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SRC);
    const program = gl.createProgram();
    if (vs === null || fs === null || program === null) {
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const uCenter = gl.getUniformLocation(program, "uCenter");
    const uHalf = gl.getUniformLocation(program, "uHalf");
    const uRadius = gl.getUniformLocation(program, "uRadius");
    const uPx = gl.getUniformLocation(program, "uPx");
    const uSpot = gl.getUniformLocation(program, "uSpot");
    const uLineColor = gl.getUniformLocation(program, "uLineColor");
    const uBaseColor = gl.getUniformLocation(program, "uBaseColor");
    const uIntensity = gl.getUniformLocation(program, "uIntensity");

    const view = { width: 1, height: 1, ratio: 1 };
    const pointer = { x: 0, y: 0, known: false };
    let spot = 0.1;
    let level = 0.45;
    let raf = 0;
    let last = 0;

    const draw = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      const sx = canvas.width / (view.width + PAD * 2);
      const sy = canvas.height / (view.height + PAD * 2);
      const halfY = view.height / 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL2RenderingContext.useProgram is not a React hook
      gl.useProgram(program);
      gl.uniform2f(uCenter, (PAD + view.width / 2) * sx, (PAD + halfY) * sy);
      gl.uniform2f(uHalf, (view.width / 2) * sx, halfY * sy);
      gl.uniform1f(uRadius, halfY * sx);
      gl.uniform1f(uPx, view.ratio);
      gl.uniform1f(uSpot, spot);
      gl.uniform3f(uLineColor, dark ? 0.45 : 0.38, dark ? 0.72 : 0.65, dark ? 1.0 : 0.98);
      gl.uniform3f(uBaseColor, dark ? 0.35 : 0.25, dark ? 0.38 : 0.3, dark ? 0.46 : 0.4);
      gl.uniform1f(uIntensity, level);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last > 0 ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      let targetSpot = wrap01(spot + dt * 0.08);
      let targetLevel = 0.45;

      if (pointer.known) {
        const rect = anchor.getBoundingClientRect();
        const x = pointer.x - rect.left - rect.width / 2;
        const y = rect.top + rect.height / 2 - pointer.y;
        const dist = Math.hypot(
          Math.max(Math.abs(x) - rect.width / 2, 0),
          Math.max(Math.abs(y) - rect.height / 2, 0),
        );
        const near = Math.max(0, 1 - dist / 220);
        if (near > 0) {
          targetSpot = loopPos(x, y, view.width / 2, view.height / 2, view.height / 2);
          targetLevel = 0.45 + near * 0.55;
        }
      }

      let diff = targetSpot - spot;
      diff -= Math.round(diff);
      spot = wrap01(spot + diff * (1 - Math.exp(-dt * 8)));
      level += (targetLevel - level) * (1 - Math.exp(-dt * 7));
      draw();
      raf = window.requestAnimationFrame(frame);
    };

    const measure = () => {
      view.width = Math.max(1, anchor.offsetWidth);
      view.height = Math.max(1, anchor.offsetHeight);
      view.ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round((view.width + PAD * 2) * view.ratio));
      canvas.height = Math.max(1, Math.round((view.height + PAD * 2) * view.ratio));
      draw();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.known = true;
    };

    const ro = new ResizeObserver(measure);
    ro.observe(anchor);
    window.addEventListener("pointermove", onMove, { passive: true });
    measure();
    raf = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <a
      ref={anchorRef}
      href={href}
      {...(dataCursor !== undefined ? { "data-cursor": dataCursor } : {})}
      className={cn(
        "pressable relative isolate inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute -inset-5 z-1 h-[calc(100%+40px)] w-[calc(100%+40px)]"
      />
      <span className="relative z-2 inline-flex items-center gap-2">{children}</span>
    </a>
  );
};

export { SpecularButtonLink };
