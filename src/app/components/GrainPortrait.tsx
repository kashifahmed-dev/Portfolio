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
  returnStart: number;
  returnFromX: number;
  returnFromY: number;
  delayMs: number;
}

const PORTRAIT_SRC = "/portrait-cutout.png";

/**
 * Pure interactive grain-compiled portrait using the background-removed cutout.
 * - Zero rectangular backdrop or boxy dust cloud.
 * - Forms organically from scattered circular grain on first load.
 * - Swipe to slice/break grains with gravity; click to shatter & rebuild,
 *   matching the interactive physics of GravityLetters.
 */
export default function GrainPortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PortraitGrain[]>([]);
  const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useMonochromeTheme();

  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;
    let rafId = 0;

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const cssW = 460;
      const cssH = 460;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample the transparent cutout silhouette at high resolution
      const sampleW = 190;
      const sampleH = 190;
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      const scale = Math.min((sampleW * 0.94) / img.width, (sampleH * 0.94) / img.height);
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

      const grains: PortraitGrain[] = [];
      const now = performance.now();
      const centerX = cssW * 0.5;
      const centerY = cssH * 0.5;

      // Stratified jittered sampling strictly inside the opaque cutout silhouette
      // (eliminates any boxy grid pattern while preserving crisp facial & shirt detail)
      const step = 2.05;
      for (let py = 1; py < sampleH - 1; py += step) {
        for (let px = 1; px < sampleW - 1; px += step) {
          const sx = Math.min(sampleW - 1, Math.floor(px));
          const sy = Math.min(sampleH - 1, Math.floor(py));
          const idx = (sy * sampleW + sx) * 4;
          const a = data[idx + 3];
          if (a < 45) continue;

          const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
          if (isWhiteBg && lum > 242) continue;

          const normLum = lum / 255;
          // Boost facial & fabric contrast so monochrome portrait reads crisply purely in grain
          const tone = theme === "dark" ? Math.pow(normLum, 0.78) : Math.pow(1 - normLum, 0.82);

          // Keep even deep shadow silhouette areas subtly defined so hair & dark shirt stay sculptural
          if (tone < 0.06 && Math.random() > 0.32) continue;

          const jitterX = (Math.random() - 0.5) * step * 0.72;
          const jitterY = (Math.random() - 0.5) * step * 0.72;
          const homeX = ((px + jitterX) / sampleW) * cssW;
          const homeY = ((py + jitterY) / sampleH) * cssH;

          // Organic radial scatter on initial load (zero rectangular frame)
          const angle = Math.atan2(homeY - centerY, homeX - centerX) + (Math.random() - 0.5) * 1.3;
          const dist = 90 + Math.random() * 190;
          const startX = homeX + Math.cos(angle) * dist;
          const startY = homeY + Math.sin(angle) * dist;

          const radius = 0.72 + tone * 0.92;
          const alpha = Math.min(0.96, 0.16 + tone * 0.8);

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
            returnStart: now,
            returnFromX: startX,
            returnFromY: startY,
            delayMs: Math.random() * 340,
          });
        }
      }

      particlesRef.current = grains;

      const rgb = theme === "dark" ? "244, 243, 239" : "12, 12, 14";
      const looseRgb = theme === "dark" ? "166, 165, 159" : "98, 97, 92";
      const floorY = cssH - 4;
      const g = 0.22;
      const healMs = 850;
      const rebuildMs = 920;

      const tick = (frameNow: number) => {
        if (cancelled) return;
        ctx.clearRect(0, 0, cssW, cssH);

        const list = particlesRef.current;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];

          if (p.returning) {
            const elapsed = frameNow - p.returnStart - p.delayMs;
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
                  p.returnStart = frameNow;
                  p.returnFromX = p.x;
                  p.returnFromY = p.y;
                  p.delayMs = 0;
                }
              }
            }
          }

          ctx.fillStyle = `rgba(${p.loose && !p.returning ? looseRgb : rgb}, ${p.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    img.src = PORTRAIT_SRC;

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 460 / rect.width;
    const scaleY = 460 / rect.height;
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

    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (p.loose && !p.returning) continue;
      const dx = p.x - x;
      const dy = p.y - y;
      if (dx * dx + dy * dy <= radiusSq) {
        p.loose = true;
        p.returning = false;
        p.settledAt = 0;
        p.delayMs = 0;
        p.vx = vx * 2.1 + (Math.random() - 0.5) * 1.8;
        p.vy = vy * 1.1 - 0.8 + (Math.random() - 0.5) * 1.4;
      }
    }
  };

  const handlePointerLeave = () => {
    lastPointerRef.current = null;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 460;
    const cy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 460;
    const list = particlesRef.current;
    const hasLoose = list.some((p) => p.loose && !p.returning);

    if (hasLoose) {
      const now = performance.now();
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (p.loose) {
          p.returning = true;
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
        p.settledAt = 0;
        p.delayMs = 0;
        p.vx = (dx / dist) * (1.2 + Math.random() * 2.2) + (Math.random() - 0.5) * 1.4;
        p.vy = -1.4 - Math.random() * 2.6;
      }
    }
  };

  return (
    <div
      className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px]"
      title={reducedMotion ? undefined : "Swipe or click to break and reform the grain portrait"}
    >
      {reducedMotion ? (
        <Image
          src={PORTRAIT_SRC}
          alt="Monochrome portrait of Kashif Ahmead"
          fill
          priority
          sizes="(max-width: 640px) 320px, (max-width: 1024px) 400px, 460px"
          className="object-contain grayscale contrast-[1.12]"
        />
      ) : (
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClick}
          aria-label="Interactive monochrome grain portrait of Kashif Ahmead"
          className="h-full w-full cursor-crosshair"
        />
      )}
    </div>
  );
}
