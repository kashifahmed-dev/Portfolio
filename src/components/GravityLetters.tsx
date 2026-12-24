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
}

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:+-";

const GravityLetters = forwardRef<GravityLettersHandle, GravityLettersProps>(
  function GravityLetters(
    {
      lines,
      colors = ["#0A0A0A", "#62615C"],
      grain = "glyph",
      grainSize = 3.2,
      gravity = 1.05,
      cut = true,
      cutWidth = 26,
      clickToCollapse = true,
      healDelay = 0.9,
      rebuildDuration = 0.65,
      className,
    },
    ref,
  ) {
    const reduced = usePrefersReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const sizerRef = useRef<HTMLHeadingElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<GrainParticle[]>([]);
    const sizeRef = useRef({ width: 0, height: 0 });
    const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(
      null,
    );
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
        p.vx = (dx / dist) * (0.9 + Math.random() * 1.8) + (Math.random() - 0.5) * 1.1;
        p.vy = -1.2 - Math.random() * 2.2;
      }
    };

    const triggerRebuild = () => {
      const now = performance.now();
      for (const p of particlesRef.current) {
        if (p.loose) {
          p.returning = true;
          p.returnStart = now;
          p.returnFromX = p.x;
          p.returnFromY = p.y;
        }
      }
    };

    useImperativeHandle(ref, () => ({
      collapse: triggerCollapse,
      rebuild: triggerRebuild,
    }));

    useEffect(() => {
      if (reduced) {
        setCanvasReady(false);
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

      const sampleHeadline = () => {
        const rect = sizer.getBoundingClientRect();
        const width = Math.ceil(rect.width);
        const height = Math.ceil(rect.height);
        if (width < 40 || height < 24) return;

        const dpr = Math.min(2, window.devicePixelRatio || 1);
        sizeRef.current = { width, height };
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const off = document.createElement("canvas");
        off.width = width;
        off.height = height;
        const octx = off.getContext("2d");
        if (!octx) return;

        const style = getComputedStyle(sizer);
        const fontSizePx = parseFloat(style.fontSize) || 64;
        const fontWeight = style.fontWeight || "600";
        const fontFamily = style.fontFamily || "sans-serif";
        const letterSpacing = style.letterSpacing || "-0.04em";

        octx.clearRect(0, 0, width, height);
        octx.fillStyle = "#000000";
        octx.font = `${fontWeight} ${fontSizePx}px ${fontFamily}`;
        octx.textBaseline = "top";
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
          const x = r.left - containerLeft;
          const y = r.top - containerTop;
          // Draw wrapped words accurately using Range measurements if a line wraps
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
                octx.fillText(word, wr.left - containerLeft, wr.top - containerTop);
              }
              offset += len;
            }
          } else {
            octx.fillText(text, x, y);
          }
        });

        const img = octx.getImageData(0, 0, width, height).data;
        const adaptiveStep = Math.max(
          grainSize,
          width < 480 ? 2.6 : width < 900 ? 3.1 : 3.5,
        );
        const nextParticles: GrainParticle[] = [];

        for (let y = 0; y < height; y += adaptiveStep) {
          for (let x = 0; x < width; x += adaptiveStep) {
            const idx = (Math.floor(y) * width + Math.floor(x)) * 4 + 3;
            if (img[idx] > 115) {
              nextParticles.push({
                homeX: x,
                homeY: y,
                x,
                y,
                vx: 0,
                vy: 0,
                char: CHARSET[(Math.floor(x * 3 + y * 5) % CHARSET.length + CHARSET.length) % CHARSET.length],
                loose: false,
                settledAt: 0,
                returning: false,
                returnStart: 0,
                returnFromX: x,
                returnFromY: y,
              });
            }
          }
        }

        particlesRef.current = nextParticles;
        if (nextParticles.length > 0 && isMounted) {
          setCanvasReady(true);
        }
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
        const { width, height } = sizeRef.current;
        if (width === 0 || height === 0) {
          rafId = requestAnimationFrame(tick);
          return;
        }

        ctx.clearRect(0, 0, width, height);
        const step = width < 480 ? 2.6 : width < 900 ? 3.1 : 3.5;
        const floorY = height - step * 0.6;
        const g = 0.34 * gravity;
        const healMs = healDelay * 1000;
        const rebuildMs = Math.max(160, rebuildDuration * 1000);
        const particles = particlesRef.current;

        if (grain === "glyph") {
          ctx.font = `600 ${Math.max(7, step * 2.1)}px var(--font-geist-mono), ui-monospace, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
        }

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (p.returning) {
            const progress = Math.min(1, (now - p.returnStart) / rebuildMs);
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
            }
          } else if (p.loose) {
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
                }
              }
            }
          }

          ctx.fillStyle = p.loose ? colors[1] : colors[0];
          if (grain === "dot") {
            ctx.beginPath();
            ctx.arc(p.x, p.y, step * 0.46, 0, Math.PI * 2);
            ctx.fill();
          } else if (grain === "square") {
            ctx.fillRect(
              p.x - step * 0.46,
              p.y - step * 0.46,
              step * 0.92,
              step * 0.92,
            );
          } else {
            if (p.loose) {
              ctx.fillText(p.char, p.x, p.y);
            } else {
              ctx.fillRect(
                p.x - step * 0.45,
                p.y - step * 0.45,
                step * 0.92,
                step * 0.92,
              );
            }
          }
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);

      return () => {
        isMounted = false;
        cancelAnimationFrame(rafId);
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
      reduced,
    ]);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduced || !cut || !canvasReady) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();
      const prev = lastPointerRef.current;

      const vx = prev ? (x - prev.x) / Math.max(8, now - prev.t) : 0;
      const vy = prev ? (y - prev.y) / Math.max(8, now - prev.t) : 0;
      lastPointerRef.current = { x, y, t: now };

      const radius = cutWidth;
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.loose && !p.returning) continue;
        const dx = p.x - x;
        const dy = p.y - y;
        if (dx * dx + dy * dy <= radius * radius) {
          p.loose = true;
          p.returning = false;
          p.settledAt = 0;
          p.vx = vx * 2.2 + (Math.random() - 0.5) * 1.4;
          p.vy = vy * 1.2 - 0.6 + (Math.random() - 0.5) * 1.0;
        }
      }
    };

    const handlePointerLeave = () => {
      lastPointerRef.current = null;
    };

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduced || !clickToCollapse || !canvasReady) return;
      const rect = e.currentTarget.getBoundingClientRect();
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
        {/* Real semantic H1: always visible on SSR / before canvas / reduced motion */}
        <h1
          ref={sizerRef}
          className={cn(
            "w-full text-[clamp(2.9rem,6.8vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#0A0A0A] [text-wrap:balance]",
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
              "pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-150",
              canvasReady ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </div>
    );
  },
);

export default GravityLetters;
