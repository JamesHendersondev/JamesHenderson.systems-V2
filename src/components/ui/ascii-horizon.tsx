"use client";

import { useEffect, useRef } from "react";

interface ProgramBundle {
  readonly program: WebGLProgram;
  readonly uniforms: Record<string, WebGLUniformLocation | null>;
}

interface TargetBundle {
  readonly textures: WebGLTexture[];
  readonly framebuffer: WebGLFramebuffer | null;
  width: number;
  height: number;
}

interface AtlasBundle {
  readonly texture: WebGLTexture | null;
  readonly count: number;
  readonly cols: number;
  readonly rows: number;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

const MAX_CLICKS = 4;
const MAX_TRAIL = 18;
const CLICK_LIFE = 1.1;
const TRAIL_LIFE = 0.65;
const TRAIL_STEP = 0.02;
const ATLAS_CELL_W = 54;
const ATLAS_CELL_H = 90;
const GLYPHS_CHARS = " .:+xX0S#";
const GLYPH_FONT = '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, monospace';

const VERTEX_SRC = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const HASH_GLSL = `
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`;

const FIELD_SRC = `#version 300 es
precision highp float;
uniform float uAspect;
uniform float uTime;
uniform vec4 uTrail[18];
uniform vec4 uClicks[4];
uniform float uFrame;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${HASH_GLSL}

vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 warp = vec2(
    noise(p * 1.5 + vec2(0.0, uTime * 0.22)),
    noise(p * 1.5 + vec2(4.3, -uTime * 0.18))
  ) - 0.5;
  vec2 q = p + warp * 0.12;

  float span = 0.5 * max(uAspect, 1.0);
  float x = q.x / span;
  float arch = -0.18 - 0.22 * x * x + 0.025 * sin(uTime * 0.45);
  float edge = q.y - arch;
  float rim = smoothstep(-0.18, 0.36, edge);
  vec2 light = vec2(0.1 * sin(uTime * 0.25) * span, 0.55);
  float glow = smoothstep(1.05, 0.1, length((q - light) / vec2(0.95 * span, 0.72)));

  float scramble = 0.0;
  for (int i = 0; i < 18; i++) {
    vec4 pt = uTrail[i];
    if (pt.z <= 0.0) continue;
    vec2 d = p - pt.xy;
    scramble = max(scramble, pt.z * exp(-dot(d, d) / 0.016));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    scramble = max(scramble, exp(-pow((d - c.z * 0.7) / 0.06, 2.0)) * c.w);
  }

  vec3 deepBlue = vec3(0.06, 0.14, 0.36);
  vec3 cobalt = vec3(0.11, 0.31, 0.85);
  vec3 ice = vec3(0.45, 0.72, 1.0);
  vec3 col = mix(deepBlue, cobalt, clamp(rim * 0.85, 0.0, 1.0));
  col = mix(col, ice, clamp(glow * 0.45, 0.0, 1.0));

  float alpha = clamp((rim * 0.62 + glow * 0.38), 0.0, 1.0);
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(col * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(1.0, scramble, 0.0, 1.0);
}`;

const COMPOSITE_SRC = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uGlyphTime;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${HASH_GLSL}

float sampleGlyph(float index, vec2 local, vec2 coord) {
  float col = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((col + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 cont = coord / uAtlasGrid;
  return textureGrad(uAtlas, atlasUv, dFdx(cont), dFdy(cont)).a;
}

void main() {
  vec4 base = texture(uField, vUv) * 0.34;
  vec2 coord = (gl_FragCoord.xy - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);

  float luma = dot(field.rgb, vec3(0.2126, 0.7152, 0.0722));
  float pick = hash12(cell + 7.31);
  float level = hash12(cell * 1.73 + 4.1);
  float tick = floor(uGlyphTime * 6.0 + level * 6.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * 0.14;
  float tone = clamp(pow(luma, 0.78) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);

  if (aux.g > 0.02) {
    float frame = floor(uGlyphTime * 18.0);
    if (hash12(cell * 3.7 + frame * 5.3) < aux.g * 1.2) {
      index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
    }
  }

  float present = step(pick, 0.78 * mix(1.0, 0.35 + tone, 0.55));
  float cutoff = smoothstep(0.02, 0.09, luma);
  float cov = sampleGlyph(index, local, coord);
  float gAlpha = 0.44 * present * cutoff * cov * mix(0.45, 1.0, level);
  vec3 gRgb = mix(field.rgb, vec3(0.62, 0.78, 1.0), 0.35) * gAlpha;

  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) - 0.5) * 0.035;
  vec4 outCol = base + vec4(gRgb, gAlpha * 0.75);
  outCol.rgb += grain * clamp(outCol.a, 0.0, 1.0);
  outCol.a = clamp(outCol.a, 0.0, 1.0);
  outCol.rgb = clamp(outCol.rgb, 0.0, outCol.a);
  outColor = outCol;
}`;

const compileShader = (
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null => {
  const shader = gl.createShader(type);
  if (shader === null) {
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const linkProgram = (gl: WebGL2RenderingContext, fragmentSrc: string): ProgramBundle | null => {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSrc);
  const program = gl.createProgram();
  if (vs === null || fs === null || program === null) {
    if (vs !== null) gl.deleteShader(vs);
    if (fs !== null) gl.deleteShader(fs);
    if (program !== null) gl.deleteProgram(program);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const count = Number(gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS));
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info !== null) {
      const name = info.name.replace(/\[0\]$/, "");
      uniforms[name] = gl.getUniformLocation(program, name);
    }
  }
  return { program, uniforms };
};

const createTarget = (gl: WebGL2RenderingContext, attachmentCount: number): TargetBundle => {
  const textures: WebGLTexture[] = [];
  for (let i = 0; i < attachmentCount; i++) {
    const tex = gl.createTexture();
    if (tex !== null) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      textures.push(tex);
    }
  }
  return { textures, framebuffer: gl.createFramebuffer(), width: 0, height: 0 };
};

const sizeTarget = (
  gl: WebGL2RenderingContext,
  target: TargetBundle,
  width: number,
  height: number,
): void => {
  if (target.width === width && target.height === height) {
    return;
  }
  target.width = width;
  target.height = height;
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  target.textures.forEach((texture, i) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, texture, 0);
  });
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
};

const buildAtlas = (gl: WebGL2RenderingContext): AtlasBundle => {
  const list = [...new Set([...GLYPHS_CHARS])];
  const cols = list.length;
  const rows = 1;
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_CELL_W * cols;
  canvas.height = ATLAS_CELL_H;
  const ctx = canvas.getContext("2d");
  if (ctx !== null) {
    ctx.font = `400 ${Math.round(ATLAS_CELL_H * 0.72)}px ${GLYPH_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff";
    list.forEach((char, index) => {
      ctx.fillText(char, index * ATLAS_CELL_W + ATLAS_CELL_W / 2, ATLAS_CELL_H / 2 + 2);
    });
  }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return { texture, count: list.length, cols, rows };
};

const AsciiHorizon = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (container === null || canvas === null || gl === null || gl === undefined) {
      return;
    }

    const field = linkProgram(gl, FIELD_SRC);
    const composite = linkProgram(gl, COMPOSITE_SRC);
    if (field === null || composite === null) {
      return;
    }

    const vao = gl.createVertexArray();
    const fieldTarget = createTarget(gl, 2);
    const atlas = buildAtlas(gl);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const view = { width: 1, height: 1, ratio: 1 };
    const trailData = new Float32Array(MAX_TRAIL * 4);
    const clickData = new Float32Array(MAX_CLICKS * 4);
    const trail: TrailPoint[] = [];
    const clicks: TrailPoint[] = [];
    const pointer = { x: 0, y: 0, inside: false };

    let time = 0;
    let glyphTime = 0;
    let frameSeed = 0;
    let grainClock = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let disposed = false;

    const draw = () => {
      const tex0 = fieldTarget.textures[0];
      const tex1 = fieldTarget.textures[1];
      if (tex0 === undefined || tex1 === undefined || atlas.texture === null) {
        return;
      }
      const aspect = view.width / view.height;
      gl.bindVertexArray(vao);
      gl.disable(gl.BLEND);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fieldTarget.framebuffer);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
      gl.viewport(0, 0, fieldTarget.width, fieldTarget.height);
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL2RenderingContext.useProgram is not a React hook
      gl.useProgram(field.program);
      gl.uniform1f(field.uniforms.uAspect ?? null, aspect);
      gl.uniform1f(field.uniforms.uTime ?? null, time);
      gl.uniform4fv(field.uniforms.uTrail ?? null, trailData);
      gl.uniform4fv(field.uniforms.uClicks ?? null, clickData);
      gl.uniform1f(field.uniforms.uFrame ?? null, frameSeed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL2RenderingContext.useProgram is not a React hook
      gl.useProgram(composite.program);
      const cellH = 18 * view.ratio;
      const cellW = cellH * (ATLAS_CELL_W / ATLAS_CELL_H);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex0);
      gl.uniform1i(composite.uniforms.uField ?? null, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex1);
      gl.uniform1i(composite.uniforms.uAux ?? null, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, atlas.texture);
      gl.uniform1i(composite.uniforms.uAtlas ?? null, 2);
      gl.uniform2f(composite.uniforms.uResolution ?? null, canvas.width, canvas.height);
      gl.uniform2f(composite.uniforms.uCell ?? null, cellW, cellH);
      gl.uniform2f(
        composite.uniforms.uOffset ?? null,
        (canvas.width - Math.ceil(canvas.width / cellW) * cellW) / 2,
        (canvas.height - Math.ceil(canvas.height / cellH) * cellH) / 2,
      );
      gl.uniform2f(composite.uniforms.uAtlasGrid ?? null, atlas.cols, atlas.rows);
      gl.uniform1f(composite.uniforms.uCount ?? null, atlas.count);
      gl.uniform1f(composite.uniforms.uGlyphTime ?? null, glyphTime);
      gl.uniform1f(composite.uniforms.uFrame ?? null, frameSeed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const updateInput = (dt: number) => {
      for (const point of trail) {
        point.age += dt;
      }
      while (trail.length > 0 && (trail[trail.length - 1]?.age ?? 0) > TRAIL_LIFE) {
        trail.pop();
      }
      for (let i = 0; i < MAX_TRAIL; i++) {
        const point = trail[i];
        if (point === undefined) {
          trailData[i * 4 + 2] = 0;
          continue;
        }
        const k = 1 - point.age / TRAIL_LIFE;
        trailData.set([point.x, point.y, k * k, 0], i * 4);
      }

      for (const click of clicks) {
        click.age += dt;
      }
      while (clicks.length > 0 && (clicks[clicks.length - 1]?.age ?? 0) > CLICK_LIFE) {
        clicks.pop();
      }
      for (let i = 0; i < MAX_CLICKS; i++) {
        const click = clicks[i];
        if (click === undefined) {
          clickData[i * 4 + 3] = 0;
          continue;
        }
        const k = click.age / CLICK_LIFE;
        const envelope = Math.min(1, click.age / 0.08) * (1 - k) * (1 - k);
        clickData.set([click.x, click.y, click.age, envelope], i * 4);
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed || !visible || document.hidden) {
        return;
      }
      const dt = last > 0 ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 1 / 60;
      last = now;
      if (!reduce) {
        time += dt * 0.45;
        glyphTime += dt * 0.7;
      }
      grainClock += dt;
      if (!reduce && grainClock > 1 / 20) {
        grainClock = 0;
        frameSeed = (frameSeed + 1) % 97;
      }
      updateInput(dt);
      draw();
      if (!reduce || clicks.length > 0 || trail.length > 0) {
        raf = window.requestAnimationFrame(frame);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (raf === 0 && !disposed && visible && !document.hidden) {
        raf = window.requestAnimationFrame(frame);
      }
    };

    const resize = () => {
      view.width = Math.max(1, container.clientWidth);
      view.height = Math.max(1, container.clientHeight);
      view.ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(view.width * view.ratio));
      canvas.height = Math.max(1, Math.round(view.height * view.ratio));
      sizeTarget(
        gl,
        fieldTarget,
        Math.max(1, Math.round(canvas.width / 2)),
        Math.max(1, Math.round(canvas.height / 2)),
      );
      draw();
      wake();
    };

    const locate = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / Math.max(1, rect.width);
      const y = 1 - (event.clientY - rect.top) / Math.max(1, rect.height);
      const aspect = rect.width / Math.max(1, rect.height);
      pointer.inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      pointer.x = (x - 0.5) * aspect;
      pointer.y = y - 0.5;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduce) {
        return;
      }
      locate(event);
      if (!pointer.inside) {
        return;
      }
      const head = trail[0];
      const gap =
        head !== undefined ? Math.hypot(pointer.x - head.x, pointer.y - head.y) : Infinity;
      if (gap < TRAIL_STEP) {
        return;
      }
      trail.unshift({ x: pointer.x, y: pointer.y, age: 0 });
      trail.length = Math.min(trail.length, MAX_TRAIL);
      wake();
    };

    const onDown = (event: PointerEvent) => {
      if (reduce) {
        return;
      }
      locate(event);
      if (!pointer.inside) {
        return;
      }
      clicks.unshift({ x: pointer.x, y: pointer.y, age: 0 });
      if (clicks.length > MAX_CLICKS) {
        clicks.pop();
      }
      wake();
    };

    const onVisibility = () => {
      last = 0;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    intersection.observe(container);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    resize();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVisibility);
      for (const tex of fieldTarget.textures) {
        gl.deleteTexture(tex);
      }
      gl.deleteFramebuffer(fieldTarget.framebuffer);
      if (atlas.texture !== null) {
        gl.deleteTexture(atlas.texture);
      }
      gl.deleteProgram(field.program);
      gl.deleteProgram(composite.program);
      gl.deleteVertexArray(vao);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="absolute inset-0 bg-linear-to-b from-band-dark via-transparent to-band-dark" />
    </div>
  );
};

export { AsciiHorizon };
