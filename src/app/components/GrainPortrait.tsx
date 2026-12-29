"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useMonochromeTheme } from "./PortfolioShell";

interface PortraitGrain {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  loose: boolean;
  settledAt: number;
  returning: boolean;
  isIntro: boolean;
  returnStart: number;
  returnFromX: number;
  returnFromY: number;
  delayMs: number;
  scatterX: number;
  scatterY: number;
  scrollDelay: number;
}

const PORTRAIT_SRC = "/portrait-cutout.png";
const PORTRAIT_CONFIG = {
  /** Rendered canvas coordinate size. Keep width and height equal. */
  canvasSize: 500,
  /** Source sampling resolution. Higher values preserve more detail. */
  sampleSize: 600,
  /** Lower values create more, smaller grains for razor-sharp stipple detail. */
  grainSpacing: 1.2,
  /** Higher values emphasize local image detail. */
  sharpness: 1,
  /** Light theme uses a darker tone curve to keep the portrait readable. */
  lightToneCurve: 0.72,
  /** Grain size range. */
  grainMinRadius: 0.2,
  grainRadiusVariation: 0.72,
  /** Image contrast and tone shaping. */
  contrast: 0.94,
  toneCurve: 1.12,
  /** Scroll positions in pixels where scattering starts and completes. */
  scrollStart: 0,
  scrollEnd: 500,
  /** Scroll response smoothing (0 to 1). */
  scrollSmoothing: 0.14,
  scrollActivationThreshold: 0.002,
  /** Disable pointer interaction after this scroll progress (0 to 1). */
  pointerInteractionUntil: 0.22,
  /** Per-grain scatter timing and fade. */
  scrollDelaySpread: 0.34,
  scrollDelayRandomness: 0.1,
  scrollFadeAmount: 0.52,
  /** Cap canvas pixel density to crisp 2x HiDPI without oversizing VRAM. */
  maxDevicePixelRatio: 2,
  /** Target redraw rate while animating; drops to 0 FPS when settled or off-screen. */
  maxFps: 60,
} as const;

const VERT_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in float aRadius;
layout(location = 2) in float aAlpha;
layout(location = 3) in float aLoose;

uniform float uCanvasSize;
uniform float uDpr;

out float vAlpha;
out float vLoose;
out float vPhysRadius;
out float vPointSize;

void main() {
  vec2 clip = (aPos / uCanvasSize) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  float physRadius = aRadius * uDpr;
  float pointSize = max(2.0, ceil(physRadius * 2.0 + 2.0));
  gl_PointSize = pointSize;
  vAlpha = aAlpha;
  vLoose = aLoose;
  vPhysRadius = physRadius;
  vPointSize = pointSize;
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform vec3 uInk;
uniform vec3 uLooseInk;

in float vAlpha;
in float vLoose;
in float vPhysRadius;
in float vPointSize;

out vec4 outColor;

void main() {
  vec2 p = (gl_PointCoord - 0.5) * vPointSize;
  float dist = length(p);
  float coverage = clamp(vPhysRadius + 0.5 - dist, 0.0, 1.0);
  float subpixelArea = min(1.0, (vPhysRadius * 2.0) * (vPhysRadius * 2.0));
  float mask = coverage * subpixelArea;
  if (mask <= 0.004) discard;
  vec3 rgb = mix(uInk, uLooseInk, vLoose);
  float a = vAlpha * mask;
  outColor = vec4(rgb * a, a);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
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

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export default function GrainPortrait() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PortraitGrain[]>([]);
  const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(
    null,
  );
  const scrollTargetRef = useRef(0);
  const scrollCurrentRef = useRef(0);
  const visibleRef = useRef(true);
  const wakeRef = useRef<() => void>(() => {});
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useMonochromeTheme();

  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;
    let rafId = 0;

    const updateScrollTarget = () => {
      const y = window.scrollY || 0;
      const next = Math.max(
        0,
        Math.min(
          1,
          (y - PORTRAIT_CONFIG.scrollStart) /
            (PORTRAIT_CONFIG.scrollEnd - PORTRAIT_CONFIG.scrollStart),
        ),
      );
      if (Math.abs(next - scrollTargetRef.current) > 0.0005) {
        scrollTargetRef.current = next;
        wakeRef.current();
      }
    };
    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (containerRef.current && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const isVisible = entries[0]?.isIntersecting ?? true;
          visibleRef.current = isVisible;
          if (isVisible) {
            wakeRef.current();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "120px" },
      );
      observer.observe(containerRef.current);
    }

    let cleanupGl: (() => void) | null = null;

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const cssW = PORTRAIT_CONFIG.canvasSize;
      const cssH = PORTRAIT_CONFIG.canvasSize;
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        PORTRAIT_CONFIG.maxDevicePixelRatio,
      );
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      const sampleW = PORTRAIT_CONFIG.sampleSize;
      const sampleH = PORTRAIT_CONFIG.sampleSize;
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";

      const scale = Math.min(
        (sampleW * 0.94) / img.width,
        (sampleH * 0.94) / img.height,
      );
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const ox = (sampleW - drawW) / 2;
      const oy = (sampleH - drawH) / 2 + 4;
      octx.drawImage(img, ox, oy, drawW, drawH);

      const { data } = octx.getImageData(0, 0, sampleW, sampleH);
      const cornerAlpha = data[3];
      const cornerLum = 0.299 * data[0] + 0.587 * data[1] + 0.114 * data[2];
      const hasTransparency = cornerAlpha < 180;
      const isWhiteBg = !hasTransparency && cornerLum > 230;

      const totalPx = sampleW * sampleH;
      const lumMap = new Float32Array(totalPx);
      const alphaMap = new Uint8Array(totalPx);

      for (let i = 0; i < totalPx; i++) {
        const idx = i * 4;
        const a = data[idx + 3];
        const lum =
          0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        lumMap[i] = lum;
        alphaMap[i] = isWhiteBg && lum > 242 ? 0 : a;
      }

      const grains: PortraitGrain[] = [];
      const centerX = cssW * 0.5;
      const centerY = cssH * 0.5;
      const step = PORTRAIT_CONFIG.grainSpacing;

      for (let py = 1; py < sampleH - 1; py += step) {
        for (let px = 1; px < sampleW - 1; px += step) {
          const sx = Math.min(sampleW - 2, Math.max(1, Math.round(px)));
          const sy = Math.min(sampleH - 2, Math.max(1, Math.round(py)));
          const pIdx = sy * sampleW + sx;
          if (alphaMap[pIdx] < 45) continue;

          const centerLum = lumMap[pIdx];
          let sumLum = 0;
          let count = 0;
          for (let ky = -1; ky <= 1; ky++) {
            const row = (sy + ky) * sampleW;
            for (let kx = -1; kx <= 1; kx++) {
              const nIdx = row + sx + kx;
              if (alphaMap[nIdx] >= 45) {
                sumLum += lumMap[nIdx];
                count++;
              }
            }
          }
          const avgLum = count > 0 ? sumLum / count : centerLum;
          const detail = centerLum - avgLum;
          const sharpLum = Math.max(
            0,
            Math.min(255, centerLum + detail * PORTRAIT_CONFIG.sharpness),
          );
          const edgeMag = Math.min(1, Math.abs(detail) / 48);

          const normLum = sharpLum / 255;
          const contrasted = Math.max(
            0,
            Math.min(1, (normLum - 0.5) * PORTRAIT_CONFIG.contrast + 0.5),
          );
          const baseTone =
            theme === "dark"
              ? Math.pow(contrasted, PORTRAIT_CONFIG.toneCurve)
              : Math.pow(1 - contrasted, PORTRAIT_CONFIG.lightToneCurve);

          const tone = Math.min(1, baseTone + edgeMag * 0.22);
          if (tone < 0.05 && Math.random() > 0.35) continue;

          const jitterX = (Math.random() - 0.5) * step * 0.24;
          const jitterY = (Math.random() - 0.5) * step * 0.24;
          const homeX = ((px + jitterX) / sampleW) * cssW;
          const homeY = ((py + jitterY) / sampleH) * cssH;

          const angle =
            Math.atan2(homeY - centerY, homeX - centerX) +
            (Math.random() - 0.5) * 1.6;
          const dist = 190 + Math.random() * 290;
          const startX = homeX + Math.cos(angle) * dist;
          const startY = homeY + Math.sin(angle) * dist;

          const radius =
            PORTRAIT_CONFIG.grainMinRadius +
            tone * PORTRAIT_CONFIG.grainRadiusVariation;
          const alpha = Math.min(0.98, 0.2 + tone * 0.78);

          const normDist = Math.min(
            1,
            Math.hypot(homeX - centerX, homeY - centerY) / (cssW * 0.5),
          );
          const delayMs = 80 + normDist * 300 + Math.random() * 260;

          grains.push({
            homeX,
            homeY,
            x: startX,
            y: startY,
            vx: 0,
            vy: 0,
            radius,
            alpha,
            loose: true,
            settledAt: 0,
            returning: true,
            isIntro: true,
            returnStart: 0,
            returnFromX: startX,
            returnFromY: startY,
            delayMs,
            scatterX: Math.cos(angle) * (85 + Math.random() * 175),
            scatterY:
              Math.sin(angle) * (75 + Math.random() * 155) -
              (12 + Math.random() * 40),
            scrollDelay:
              (1 - normDist) * PORTRAIT_CONFIG.scrollDelaySpread +
              Math.random() * PORTRAIT_CONFIG.scrollDelayRandomness,
          });
        }
      }

      particlesRef.current = grains;

      // Prefer GPU-accelerated WebGL2 rendering; fall back to 2D Canvas if unavailable
      const gl = canvas.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
      const program = gl ? createProgram(gl) : null;
      const ctx2d = !gl || !program ? canvas.getContext("2d") : null;
      if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      let vao: WebGLVertexArrayObject | null = null;
      let vbo: WebGLBuffer | null = null;
      let vertexData: Float32Array | null = null;
      let uCanvasSizeLoc: WebGLUniformLocation | null = null;
      let uDprLoc: WebGLUniformLocation | null = null;
      let uInkLoc: WebGLUniformLocation | null = null;
      let uLooseInkLoc: WebGLUniformLocation | null = null;

      if (gl && program) {
        const stride = 5; // x, y, radius, alpha, loose
        vertexData = new Float32Array(grains.length * stride);
        vao = gl.createVertexArray();
        vbo = gl.createBuffer();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, vertexData.byteLength, gl.DYNAMIC_DRAW);

        const byteStride = stride * 4;
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, byteStride, 0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 1, gl.FLOAT, false, byteStride, 8);
        gl.enableVertexAttribArray(2);
        gl.vertexAttribPointer(2, 1, gl.FLOAT, false, byteStride, 12);
        gl.enableVertexAttribArray(3);
        gl.vertexAttribPointer(3, 1, gl.FLOAT, false, byteStride, 16);
        gl.bindVertexArray(null);

        uCanvasSizeLoc = gl.getUniformLocation(program, "uCanvasSize");
        uDprLoc = gl.getUniformLocation(program, "uDpr");
        uInkLoc = gl.getUniformLocation(program, "uInk");
        uLooseInkLoc = gl.getUniformLocation(program, "uLooseInk");

        cleanupGl = () => {
          if (vbo) gl.deleteBuffer(vbo);
          if (vao) gl.deleteVertexArray(vao);
          gl.deleteProgram(program);
        };
      }

      const inkRgb: [number, number, number] =
        theme === "dark" ? [244 / 255, 243 / 255, 239 / 255] : [12 / 255, 12 / 255, 14 / 255];
      const looseRgb: [number, number, number] =
        theme === "dark" ? [166 / 255, 165 / 255, 159 / 255] : [98 / 255, 97 / 255, 92 / 255];
      const cssInk = theme === "dark" ? "244, 243, 239" : "12, 12, 14";
      const cssLooseInk = theme === "dark" ? "166, 165, 159" : "98, 97, 92";

      const floorY = cssH - 4;
      const g = 0.22;
      const healMs = 850;
      const rebuildMs = 920;
      const introMs = 1750;
      let introStartedAt: number | null = null;
      let lastFrameAt = 0;

      const tick = (frameNow: number) => {
        rafId = 0;
        if (cancelled || !visibleRef.current) return;
        if (frameNow - lastFrameAt < 1000 / PORTRAIT_CONFIG.maxFps) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        lastFrameAt = frameNow;

        if (introStartedAt === null) {
          introStartedAt = frameNow;
          const initList = particlesRef.current;
          for (let i = 0; i < initList.length; i++) {
            initList[i].returnStart = frameNow;
          }
        }

        scrollCurrentRef.current +=
          (scrollTargetRef.current - scrollCurrentRef.current) *
          PORTRAIT_CONFIG.scrollSmoothing;
        const scrollSettled =
          Math.abs(scrollTargetRef.current - scrollCurrentRef.current) < 0.0005;
        if (scrollSettled) {
          scrollCurrentRef.current = scrollTargetRef.current;
        }
        const scrollScatter = scrollCurrentRef.current;
        const hasScrollScatter =
          scrollScatter > PORTRAIT_CONFIG.scrollActivationThreshold;

        const list = particlesRef.current;
        let anyAnimating = !scrollSettled;

        if (gl && program && vao && vbo && vertexData) {
          let offset = 0;
          for (let i = 0; i < list.length; i++) {
            const p = list[i];

            if (p.returning) {
              anyAnimating = true;
              const elapsed = frameNow - p.returnStart - p.delayMs;
              const duration = p.isIntro ? introMs : rebuildMs;
              if (elapsed > 0) {
                const progress = Math.min(1, elapsed / duration);
                const eased = 1 - Math.pow(1 - progress, 4);
                p.x = p.returnFromX + (p.homeX - p.returnFromX) * eased;
                p.y = p.returnFromY + (p.homeY - p.returnFromY) * eased;
                if (progress >= 1) {
                  p.x = p.homeX;
                  p.y = p.homeY;
                  p.vx = 0;
                  p.vy = 0;
                  p.loose = false;
                  p.returning = false;
                  p.isIntro = false;
                  p.settledAt = 0;
                  p.delayMs = 0;
                }
              }
            } else if (p.loose) {
              anyAnimating = true;
              p.vy += g;
              p.vx *= 0.982;
              p.x += p.vx;
              p.y += p.vy;

              if (p.x < 4) {
                p.x = 4;
                p.vx *= -0.45;
              } else if (p.x > cssW - 4) {
                p.x = cssW - 4;
                p.vx *= -0.45;
              }

              if (p.y >= floorY) {
                p.y = floorY;
                p.vy *= -0.25;
                p.vx *= 0.78;
                if (Math.abs(p.vy) < 0.25) {
                  p.vy = 0;
                  if (p.settledAt === 0) {
                    p.settledAt = frameNow;
                  } else if (frameNow - p.settledAt >= healMs) {
                    p.returning = true;
                    p.isIntro = false;
                    p.returnStart = frameNow;
                    p.returnFromX = p.x;
                    p.returnFromY = p.y;
                    p.delayMs = 0;
                  }
                }
              }
            }

            let dx = p.x;
            let dy = p.y;
            let dr = p.radius;
            let alpha = p.alpha;
            let isLoose = p.loose && !p.returning ? 1.0 : 0.0;

            if (hasScrollScatter && isLoose < 0.5) {
              const localT = Math.max(
                0,
                Math.min(
                  1,
                  (scrollScatter - p.scrollDelay) /
                    Math.max(0.15, 1 - p.scrollDelay),
                ),
              );
              const easedS = localT * localT * (3 - 2 * localT);
              dx += p.scatterX * easedS;
              dy += p.scatterY * easedS;
              dr = p.radius * (1 - easedS * 0.3);
              alpha = p.alpha * (1 - easedS * PORTRAIT_CONFIG.scrollFadeAmount);
              if (easedS > 0.06) isLoose = 1.0;
            }

            vertexData[offset++] = dx;
            vertexData[offset++] = dy;
            vertexData[offset++] = dr;
            vertexData[offset++] = alpha;
            vertexData[offset++] = isLoose;
          }

          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          gl.useProgram(program);
          gl.uniform1f(uCanvasSizeLoc, cssW);
          gl.uniform1f(uDprLoc, dpr);
          gl.uniform3f(uInkLoc, inkRgb[0], inkRgb[1], inkRgb[2]);
          gl.uniform3f(uLooseInkLoc, looseRgb[0], looseRgb[1], looseRgb[2]);
          gl.bindVertexArray(vao);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertexData);
          gl.drawArrays(gl.POINTS, 0, list.length);
          gl.bindVertexArray(null);
        } else if (ctx2d) {
          ctx2d.clearRect(0, 0, cssW, cssH);
          for (let i = 0; i < list.length; i++) {
            const p = list[i];
            if (p.returning) {
              anyAnimating = true;
              const elapsed = frameNow - p.returnStart - p.delayMs;
              const duration = p.isIntro ? introMs : rebuildMs;
              if (elapsed > 0) {
                const progress = Math.min(1, elapsed / duration);
                const eased = 1 - Math.pow(1 - progress, 4);
                p.x = p.returnFromX + (p.homeX - p.returnFromX) * eased;
                p.y = p.returnFromY + (p.homeY - p.returnFromY) * eased;
                if (progress >= 1) {
                  p.x = p.homeX;
                  p.y = p.homeY;
                  p.vx = 0;
                  p.vy = 0;
                  p.loose = false;
                  p.returning = false;
                  p.isIntro = false;
                  p.settledAt = 0;
                  p.delayMs = 0;
                }
              }
            } else if (p.loose) {
              anyAnimating = true;
              p.vy += g;
              p.vx *= 0.982;
              p.x += p.vx;
              p.y += p.vy;
              if (p.y >= floorY) {
                p.y = floorY;
                p.vy *= -0.25;
                p.vx *= 0.78;
                if (Math.abs(p.vy) < 0.25) {
                  p.vy = 0;
                  if (p.settledAt === 0) p.settledAt = frameNow;
                  else if (frameNow - p.settledAt >= healMs) {
                    p.returning = true;
                    p.isIntro = false;
                    p.returnStart = frameNow;
                    p.returnFromX = p.x;
                    p.returnFromY = p.y;
                    p.delayMs = 0;
                  }
                }
              }
            }
            const d = p.radius * 2;
            ctx2d.fillStyle = `rgba(${p.loose && !p.returning ? cssLooseInk : cssInk}, ${p.alpha.toFixed(2)})`;
            ctx2d.fillRect(p.x - p.radius, p.y - p.radius, d, d);
          }
        }

        if (anyAnimating) {
          rafId = requestAnimationFrame(tick);
        }
      };

      wakeRef.current = () => {
        if (cancelled || !visibleRef.current || rafId) return;
        rafId = requestAnimationFrame(tick);
      };

      wakeRef.current();
    };

    img.src = PORTRAIT_SRC;

    return () => {
      cancelled = true;
      wakeRef.current = () => {};
      window.removeEventListener("scroll", updateScrollTarget);
      observer?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      cleanupGl?.();
    };
  }, [reducedMotion, theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (
      reducedMotion ||
      scrollTargetRef.current > PORTRAIT_CONFIG.pointerInteractionUntil
    )
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = PORTRAIT_CONFIG.canvasSize / rect.width;
    const scaleY = PORTRAIT_CONFIG.canvasSize / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const now = performance.now();
    const prev = lastPointerRef.current;

    const vx = prev ? (x - prev.x) / Math.max(8, now - prev.t) : 0;
    const vy = prev ? (y - prev.y) / Math.max(8, now - prev.t) : 0;
    lastPointerRef.current = { x, y, t: now };

    const radius = 34;
    const radiusSq = radius * radius;
    const list = particlesRef.current;
    let disturbed = false;

    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (p.loose && !p.returning) continue;
      const dx = p.x - x;
      const dy = p.y - y;
      if (dx * dx + dy * dy <= radiusSq) {
        p.loose = true;
        p.returning = false;
        p.isIntro = false;
        p.settledAt = 0;
        p.delayMs = 0;
        p.vx = vx * 2.1 + (Math.random() - 0.5) * 1.8;
        p.vy = vy * 1.1 - 0.8 + (Math.random() - 0.5) * 1.4;
        disturbed = true;
      }
    }
    if (disturbed) wakeRef.current();
  };

  const handlePointerLeave = () => {
    lastPointerRef.current = null;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx =
      ((e.clientX - rect.left) / Math.max(1, rect.width)) *
      PORTRAIT_CONFIG.canvasSize;
    const cy =
      ((e.clientY - rect.top) / Math.max(1, rect.height)) *
      PORTRAIT_CONFIG.canvasSize;
    const list = particlesRef.current;
    const hasLoose = list.some((p) => p.loose && !p.returning);

    if (hasLoose) {
      const now = performance.now();
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (p.loose) {
          p.returning = true;
          p.isIntro = false;
          p.returnStart = now;
          p.returnFromX = p.x;
          p.returnFromY = p.y;
          p.delayMs = 0;
        }
      }
    } else {
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const dx = p.homeX - cx;
        const dy = p.homeY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        p.loose = true;
        p.returning = false;
        p.isIntro = false;
        p.settledAt = 0;
        p.delayMs = 0;
        p.vx =
          (dx / dist) * (1.2 + Math.random() * 2.2) +
          (Math.random() - 0.5) * 1.4;
        p.vy = -1.4 - Math.random() * 2.6;
      }
    }
    wakeRef.current();
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center overflow-visible sm:h-[330px] sm:w-[330px] lg:h-[360px] lg:w-[360px] xl:h-[390px] xl:w-[390px]"
      title={
        reducedMotion
          ? undefined
          : "Swipe or click to break and reform the grain portrait"
      }
    >
      {reducedMotion ? (
        <Image
          src={PORTRAIT_SRC}
          alt="Monochrome portrait of Kashif Ahmead"
          fill
          preload
          unoptimized
          sizes="(max-width: 640px) 300px, (max-width: 1024px) 390px, 460px"
          className="object-contain grayscale contrast-[1.15]"
        />
      ) : (
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClick}
          aria-label="Interactive monochrome grain portrait of Kashif Ahmead"
          className="h-full w-full overflow-visible"
        />
      )}
    </div>
  );
}
