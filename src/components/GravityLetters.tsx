"use client";

import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

export interface GravityLettersHandle {
  collapse: (nx?: number, ny?: number) => void;
  rebuild: () => void;
}

export interface GravityLettersProps {
  lines: string[];
  colors?: [string, string];
  grain?: "glyph" | "dot" | "square";
  grainSize?: number;
  gravity?: number;
  cut?: boolean;
  cutWidth?: number;
  clickToCollapse?: boolean;
  healDelay?: number;
  rebuildDuration?: number;
  assembleOnLoad?: boolean;
  className?: string;
}

interface GrainParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  loose: boolean;
  settledAt: number;
  returning: boolean;
  returnStart: number;
  returnFromX: number;
  returnFromY: number;
  delayMs: number;
}

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:+-";

const GravityLetters = forwardRef<GravityLettersHandle, GravityLettersProps>(
  function GravityLetters(
    {
      lines,
      colors = ["#0A0A0A", "#62615C"],
      grain = "dot",
      grainSize = 2.1,
      gravity = 0.85,
      cut = true,
      cutWidth = 28,
      clickToCollapse = true,
      healDelay = 0.85,
      rebuildDuration = 0.65,
      assembleOnLoad = true,
      className,
    },
    ref,
  ) {
    const reduced = usePrefersReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const sizerRef = useRef<HTMLHeadingElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<GrainParticle[]>([]);
    const sizeRef = useRef({ width: 0, height: 0, step: 2.2 });
    const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(null);
    const wakeRef = useRef<() => void>(() => {});
    const [canvasReady, setCanvasReady] = useState(false);

    const triggerCollapse = (nx = 0.5, ny = 0.5) => {
      const { width, height } = sizeRef.current;
      const cx = nx * width;
      const cy = ny * height;
      for (const p of particlesRef.current) {
        const dx = p.homeX - cx;
        const dy = p.homeY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        p.loose = true;
        p.returning = false;
        p.settledAt = 0;
        p.delayMs = 0;
        p.vx = (dx / dist) * (0.9 + Math.random() * 1.8) + (Math.random() - 0.5) * 1.1;
        p.vy = -1.2 - Math.random() * 2.2;
      }
      wakeRef.current();
    };

    const triggerRebuild = () => {
      const now = performance.now();
      for (const p of particlesRef.current) {
        if (p.loose) {
          p.returning = true;
          p.returnStart = now;
          p.returnFromX = p.x;
          p.returnFromY = p.y;
          p.delayMs = 0;
        }
      }
      wakeRef.current();
    };

    useImperativeHandle(ref, () => ({
      collapse: triggerCollapse,
      rebuild: triggerRebuild,
    }));

    useEffect(() => {
      if (reduced) {
        return;
      }

      const container = containerRef.current;
      const sizer = sizerRef.current;
      const canvas = canvasRef.current;
      if (!container || !sizer || !canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let rafId = 0;
      let isMounted = true;
      let hasAssembledOnce = false;

      const sampleHeadline = () => {
        const rect = sizer.getBoundingClientRect();
        const width = Math.ceil(rect.width);
        const height = Math.ceil(rect.height);
        if (width < 40 || height < 24) return;

        const style = getComputedStyle(sizer);
        const fontSizePx = parseFloat(style.fontSize) || 64;
        const fontWeight = style.fontWeight || "600";
        const fontFamily = style.fontFamily || "sans-serif";
        const letterSpacing = style.letterSpacing || "-0.03em";

        // Vertical bleed prevents clipping ascenders (e.g. capital R) and descenders (g, p)
        const padY = Math.ceil(fontSizePx * 0.24);
        const canvasH = height + padY * 2;

        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const step = Math.max(1.75, Math.min(grainSize, width < 480 ? 2.1 : 2.35));
        sizeRef.current = { width, height: canvasH, step };

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(canvasH * dpr);
        canvas.style.top = `${-padY}px`;
        canvas.style.height = `${canvasH}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Render text at 2x resolution onto offscreen canvas for crisp, uniform letterforms
        const scale = 2;
        const off = document.createElement("canvas");
        off.width = width * scale;
        off.height = canvasH * scale;
        const octx = off.getContext("2d", { willReadFrequently: true });
        if (!octx) return;

        octx.scale(scale, scale);
        octx.clearRect(0, 0, width, canvasH);
        octx.fillStyle = "#000000";
        octx.font = `${fontWeight} ${fontSizePx}px ${fontFamily}`;
        octx.textBaseline = "middle";
        octx.textAlign = "left";
        if ("letterSpacing" in octx) {
          (octx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
            letterSpacing;
        }

        const lineSpans = sizer.querySelectorAll<HTMLElement>("[data-gravity-line]");
        const containerTop = rect.top;
        const containerLeft = rect.left;

        lineSpans.forEach((span) => {
          const r = span.getBoundingClientRect();
          const text = span.textContent || "";
          const textNode = span.firstChild;
          if (textNode && textNode.nodeType === Node.TEXT_NODE) {
            const words = text.split(/(\s+)/);
            let offset = 0;
            const range = document.createRange();
            for (const word of words) {
              const len = word.length;
              if (word.trim().length > 0) {
                range.setStart(textNode, offset);
                range.setEnd(textNode, offset + len);
                const wr = range.getBoundingClientRect();
                const wx = wr.left - containerLeft;
                const wy = wr.top - containerTop + wr.height / 2 + padY;
                octx.fillText(word, wx, wy);
              }
              offset += len;
            }
          } else {
            const x = r.left - containerLeft;
            const y = r.top - containerTop + r.height / 2 + padY;
            octx.fillText(text, x, y);
          }
        });

        const img = octx.getImageData(0, 0, off.width, off.height).data;
        const nextParticles: GrainParticle[] = [];
        const now = performance.now();
        const shouldIntro = assembleOnLoad && !hasAssembledOnce;

        for (let y = step * 0.5; y < canvasH; y += step) {
          const sy = Math.min(off.height - 1, Math.round(y * scale));
          for (let x = step * 0.5; x < width; x += step) {
            const sx = Math.min(off.width - 1, Math.round(x * scale));
            const idx = (sy * off.width + sx) * 4 + 3;
            if (img[idx] > 105) {
              const angle = Math.random() * Math.PI * 2;
              const dist = 36 + Math.random() * 95;
              const startX = shouldIntro ? x + Math.cos(angle) * dist : x;
              const startY = shouldIntro ? y + Math.sin(angle) * dist : y;
              nextParticles.push({
                homeX: x,
                homeY: y,
                x: startX,
                y: startY,
                vx: 0,
                vy: 0,
                char: CHARSET[
                  ((Math.floor(x * 3 + y * 5) % CHARSET.length) + CHARSET.length) %
                    CHARSET.length
                ],
                loose: shouldIntro,
                settledAt: 0,
                returning: shouldIntro,
                returnStart: now,
                returnFromX: startX,
                returnFromY: startY,
                delayMs: shouldIntro ? Math.random() * 240 : 0,
              });
            }
          }
        }

        hasAssembledOnce = true;
        particlesRef.current = nextParticles;
        if (nextParticles.length > 0 && isMounted) {
          setCanvasReady(true);
        }
        wakeRef.current();
      };

      const init = () => {
        if (!isMounted) return;
        sampleHeadline();
      };

      if (document.fonts?.ready) {
        document.fonts.ready.then(init);
      } else {
        init();
      }

      const ro = new ResizeObserver(() => sampleHeadline());
      ro.observe(container);

      const tick = (now: number) => {
        rafId = 0;
        if (!isMounted) return;
        const { width, height, step } = sizeRef.current;
        if (width === 0 || height === 0) return;

        ctx.clearRect(0, 0, width, height);
        const floorY = height - step * 0.6;
        const g = 0.34 * gravity;
        const healMs = healDelay * 1000;
        const rebuildMs = Math.max(240, rebuildDuration * 1000);
        const particles = particlesRef.current;

        if (grain === "glyph") {
          ctx.font = `600 ${Math.max(7, step * 2.1)}px var(--font-geist-mono), ui-monospace, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
        }

        const dotRadius = step * 0.56;
        let anyActive = false;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (p.returning) {
            anyActive = true;
            const elapsed = now - p.returnStart - p.delayMs;
            if (elapsed > 0) {
              const progress = Math.min(1, elapsed / rebuildMs);
              const eased = 1 - Math.pow(1 - progress, 3);
              p.x = p.returnFromX + (p.homeX - p.returnFromX) * eased;
              p.y = p.returnFromY + (p.homeY - p.returnFromY) * eased;
              if (progress >= 1) {
                p.x = p.homeX;
                p.y = p.homeY;
                p.vx = 0;
                p.vy = 0;
                p.loose = false;
                p.returning = false;
                p.settledAt = 0;
                p.delayMs = 0;
              }
            }
          } else if (p.loose) {
            anyActive = true;
            p.vy += g;
            p.vx *= 0.985;
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 2) {
              p.x = 2;
              p.vx *= -0.4;
            } else if (p.x > width - 2) {
              p.x = width - 2;
              p.vx *= -0.4;
            }

            if (p.y >= floorY) {
              p.y = floorY;
              p.vy *= -0.22;
              p.vx *= 0.74;
              if (Math.abs(p.vy) < 0.25) {
                p.vy = 0;
                if (p.settledAt === 0) {
                  p.settledAt = now;
                } else if (now - p.settledAt >= healMs) {
                  p.returning = true;
                  p.returnStart = now;
                  p.returnFromX = p.x;
                  p.returnFromY = p.y;
                  p.delayMs = 0;
                }
              }
            }
          }
        }

        if (grain === "dot") {
          ctx.fillStyle = colors[0];
          ctx.beginPath();
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (!p.loose) {
              ctx.moveTo(p.x + dotRadius, p.y);
              ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
            }
          }
          ctx.fill();

          ctx.fillStyle = colors[1];
          ctx.beginPath();
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (p.loose) {
              ctx.moveTo(p.x + dotRadius, p.y);
              ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
            }
          }
          ctx.fill();
        } else {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.fillStyle = p.loose ? colors[1] : colors[0];
            if (grain === "glyph" && p.loose) {
              ctx.fillText(p.char, p.x, p.y);
            } else {
              ctx.fillRect(
                p.x - dotRadius,
                p.y - dotRadius,
                dotRadius * 2,
                dotRadius * 2,
              );
            }
          }
        }

        if (anyActive) {
          rafId = requestAnimationFrame(tick);
        }
      };

      wakeRef.current = () => {
        if (!isMounted || rafId) return;
        rafId = requestAnimationFrame(tick);
      };

      wakeRef.current();

      return () => {
        isMounted = false;
        wakeRef.current = () => {};
        if (rafId) cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    }, [
      lines,
      colors,
      grain,
      grainSize,
      gravity,
      healDelay,
      rebuildDuration,
      assembleOnLoad,
      reduced,
    ]);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduced || !cut || !canvasReady) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();
      const prev = lastPointerRef.current;

      const vx = prev ? (x - prev.x) / Math.max(8, now - prev.t) : 0;
      const vy = prev ? (y - prev.y) / Math.max(8, now - prev.t) : 0;
      lastPointerRef.current = { x, y, t: now };

      const radius = cutWidth;
      const radiusSq = radius * radius;
      const particles = particlesRef.current;
      let disturbed = false;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.loose && !p.returning) continue;
        const dx = p.x - x;
        const dy = p.y - y;
        if (dx * dx + dy * dy <= radiusSq) {
          p.loose = true;
          p.returning = false;
          p.settledAt = 0;
          p.delayMs = 0;
          p.vx = vx * 2.2 + (Math.random() - 0.5) * 1.4;
          p.vy = vy * 1.2 - 0.6 + (Math.random() - 0.5) * 1.0;
          disturbed = true;
        }
      }
      if (disturbed) wakeRef.current();
    };

    const handlePointerLeave = () => {
      lastPointerRef.current = null;
    };

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduced || !clickToCollapse || !canvasReady) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const hasLoose = particlesRef.current.some((p) => p.loose && !p.returning);
      if (hasLoose) {
        triggerRebuild();
      } else {
        triggerCollapse(
          (e.clientX - rect.left) / Math.max(1, rect.width),
          (e.clientY - rect.top) / Math.max(1, rect.height),
        );
      }
    };

    return (
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        title={reduced ? undefined : "Swipe or click to slice the headline"}
        className={cn(
          "relative w-full select-none",
          !reduced && canvasReady && "cursor-crosshair",
          className,
        )}
      >
        {/* Semantic H1 used for exact layout measurement & reduced-motion fallback */}
        <h1
          ref={sizerRef}
          className={cn(
            "w-full font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--ink)] [text-wrap:balance]",
            !reduced && canvasReady && "text-transparent",
          )}
        >
          {lines.map((line, i) => (
            <span key={i} data-gravity-line className="block">
              {line}
            </span>
          ))}
        </h1>

        {!reduced && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-0 w-full transition-opacity duration-150",
              canvasReady ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </div>
    );
  },
);

export default GravityLetters;
