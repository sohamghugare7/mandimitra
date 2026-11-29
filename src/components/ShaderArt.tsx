"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type ShaderArtProps = {
  intensity?: number;
  speed?: number;
  interactive?: boolean;
  className?: string;
};

type Uniforms = {
  resolution: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
  pointer: WebGLUniformLocation | null;
  accent: WebGLUniformLocation | null;
  intensity: WebGLUniformLocation | null;
};

type RenderOptions = Required<Pick<ShaderArtProps, "intensity" | "speed" | "interactive">>;

const VERTEX_SHADER = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uAccent;
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += noise(p) * amplitude;
    p = p * 2.02 + vec2(17.1, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
  vec2 p = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 pointerOffset = (uPointer - 0.5) * 0.24;
  float t = uTime * 0.10;

  float first = fbm(p * 2.5 + pointerOffset + vec2(t, -t * 0.62));
  float second = fbm(p * 3.2 + vec2(-t * 0.55, t * 0.38) + first * 0.72);
  float wave = 0.5 + 0.5 * sin((p.y * 5.0) + (first * 5.2) + (t * 1.4));
  float flowingShape = smoothstep(0.43, 0.83, second) * (0.34 + wave * 0.66);
  float pointerGlow = exp(-length(p - pointerOffset) * 3.2) * 0.22;

  float alpha = (flowingShape * 0.15 + pointerGlow * 0.055) * clamp(uIntensity, 0.0, 1.0);
  alpha = clamp(alpha, 0.0, 0.19);
  vec3 colour = uAccent * (0.86 + second * 0.28);
  gl_FragColor = vec4(colour, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function readAccent(canvas: HTMLCanvasElement): [number, number, number] {
  const cssColour = window.getComputedStyle(canvas).color || "rgb(16, 185, 129)";
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const context = probe.getContext("2d", { willReadFrequently: true });
  if (!context) return [16 / 255, 185 / 255, 129 / 255];
  context.fillStyle = cssColour;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return [pixel[0] / 255, pixel[1] / 255, pixel[2] / 255];
}

export function ShaderArt({
  intensity = 0.78,
  speed = 0.48,
  interactive = true,
  className = "",
}: ShaderArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const optionsRef = useRef<RenderOptions>({ intensity, speed, interactive });
  const [fallback, setFallback] = useState(false);
  optionsRef.current = { intensity, speed, interactive };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();

    if (!vertex || !fragment || !program) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      if (program) gl.deleteProgram(program);
      setFallback(true);
      return;
    }

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setFallback(true);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      setFallback(true);
      return;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const uniforms: Uniforms = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      pointer: gl.getUniformLocation(program, "uPointer"),
      accent: gl.getUniformLocation(program, "uAccent"),
      intensity: gl.getUniformLocation(program, "uIntensity"),
    };

    let frameId = 0;
    let lastFrameTime = 0;
    let elapsed = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let disposed = false;
    let pixelWidth = 1;
    let pixelHeight = 1;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const parent = canvas.parentElement;
    const eventRoot: HTMLElement | Document = parent ?? document;

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const area = Math.max(1, rect.width * rect.height * dpr * dpr);
      const budgetScale = Math.min(1, Math.sqrt(1_000_000 / area));
      const scale = dpr * budgetScale;
      pixelWidth = Math.max(1, Math.floor(rect.width * scale));
      pixelHeight = Math.max(1, Math.floor(rect.height * scale));

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      renderFrame(0);
    };

    const updateAccent = () => {
      const accent = readAccent(canvas);
      gl.useProgram(program);
      gl.uniform3fv(uniforms.accent, accent);
    };

    const renderFrame = (deltaSeconds: number) => {
      if (disposed) return;
      elapsed += deltaSeconds * Math.max(0, Math.min(optionsRef.current.speed, 2));
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.resolution, pixelWidth, pixelHeight);
      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform2f(uniforms.pointer, pointerX, pointerY);
      gl.uniform1f(uniforms.intensity, Math.max(0, Math.min(optionsRef.current.intensity, 1)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrameTime = 0;
    };

    const tick = (now: number) => {
      if (disposed) return;
      const delta = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 0;
      lastFrameTime = now;
      renderFrame(delta);
      frameId = window.requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (disposed) return;
      if (reducedMotion.matches) {
        stop();
        renderFrame(0);
        return;
      }
      if (isVisible && isPageVisible && !frameId) {
        frameId = window.requestAnimationFrame(tick);
      } else if ((!isVisible || !isPageVisible) && frameId) {
        stop();
      }
    };

    const onPointerMove = (event: Event) => {
      if (!optionsRef.current.interactive || !(event instanceof PointerEvent)) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      pointerY = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    };

    const onPointerLeave = () => {
      pointerX = 0.5;
      pointerY = 0.5;
    };

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncPlayback();
    };

    const onMotionChange = () => syncPlayback();
    const onContextLost = (event: Event) => {
      event.preventDefault();
      setFallback(true);
      stop();
    };

    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updateCanvasSize)
      : null;
    resizeObserver?.observe(canvas);

    const intersectionObserver = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver((entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          syncPlayback();
        })
      : null;
    intersectionObserver?.observe(canvas);

    eventRoot.addEventListener("pointermove", onPointerMove, { passive: true });
    eventRoot.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", updateCanvasSize, { passive: true });
    reducedMotion.addEventListener?.("change", onMotionChange);
    canvas.addEventListener("webglcontextlost", onContextLost);

    updateAccent();
    updateCanvasSize();
    syncPlayback();

    return () => {
      disposed = true;
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      eventRoot.removeEventListener("pointermove", onPointerMove);
      eventRoot.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", updateCanvasSize);
      reducedMotion.removeEventListener?.("change", onMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  const wrapperStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 1,
  };

  const fallbackStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(ellipse at 18% 30%, rgba(16,185,129,.22), transparent 48%), radial-gradient(ellipse at 78% 72%, rgba(16,185,129,.15), transparent 44%)",
    mixBlendMode: "screen",
  };

  const canvasStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    display: fallback ? "none" : "block",
    color: "var(--mandi-shader-accent, #10B981)",
  };

  return (
    <div aria-hidden="true" className={className} style={wrapperStyle} data-shader-art="mandimitra">
      <div style={fallbackStyle} />
      <canvas ref={canvasRef} tabIndex={-1} style={canvasStyle} />
    </div>
  );
}

export function MandiMitraHeroShaderLayer() {
  return (
    <ShaderArt
      className="mandimitra-hero-shader"
      intensity={0.78}
      speed={0.48}
      interactive
    />
  );
}

export function MandiMitraShaderHero({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${className}`}>
      <MandiMitraHeroShaderLayer />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

export default ShaderArt;
