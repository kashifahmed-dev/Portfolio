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
  bucket: number;
  loose: boolean;
  settledAt: number;
  returning: boolean;
  isIntro: boolean;
  returnStart: number;
  returnFromX: number;
  returnFromY: number;
  delayMs: number;
}

const PORTRAIT_SRC = "/portrait-cutout.png";
const ALPHA_BUCKETS = 16;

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

      const sampleW = 240;
      const sampleH = 240;
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";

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

      const totalPx = sampleW * sampleH;
      const lumMap = new Float32Array(totalPx);
      const alphaMap = new Uint8Array(totalPx);

      for (let i = 0; i < totalPx; i++) {
        const idx = i * 4;
        const a = data[idx + 3];
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        lumMap[i] = lum;
        alphaMap[i] = isWhiteBg && lum > 242 ? 0 : a;
      }

      const grains: PortraitGrain[] = [];
      const centerX = cssW * 0.5;
      const centerY = cssH * 0.5;
      const step = 1.55;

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
          const sharpLum = Math.max(0, Math.min(255, centerLum + detail * 1.25));
          const edgeMag = Math.min(1, Math.abs(detail) / 48);

          const normLum = sharpLum / 255;
          const contrasted = Math.max(0, Math.min(1, (normLum - 0.5) * 1.26 + 0.5));
          const baseTone =
            theme === "dark" ? Math.pow(contrasted, 0.8) : Math.pow(1 - contrasted, 0.84);
          const tone = Math.min(1, baseTone + edgeMag * 0.22);

          if (tone < 0.05 && Math.random() > 0.35) continue;

          const jitterX = (Math.random() - 0.5) * step * 0.24;
          const jitterY = (Math.random() - 0.5) * step * 0.24;
          const homeX = ((px + jitterX) / sampleW) * cssW;
          const homeY = ((py + jitterY) / sampleH) * cssH;

          const angle =
            Math.atan2(homeY - centerY, homeX - centerX) + (Math.random() - 0.5) * 1.6;
          const dist = 75 + Math.random() * 145;
          const startX = Math.max(12, Math.min(cssW - 12, homeX + Math.cos(angle) * dist));
          const startY = Math.max(12, Math.min(cssH - 12, homeY + Math.sin(angle) * dist));

          const radius = 0.56 + tone * 0.78;
          const alpha = Math.min(0.98, 0.2 + tone * 0.78);
          const bucket = Math.min(
            ALPHA_BUCKETS - 1,
            Math.max(0, Math.floor(alpha * ALPHA_BUCKETS))
          );

          const normDist = Math.min(
            1,
            Math.hypot(homeX - centerX, homeY - centerY) / (cssW * 0.5)
          );
          const delayMs = 120 + normDist * 260 + Math.random() * 240;

          grains.push({
            homeX,
            homeY,
            x: startX,
            y: startY,
            vx: 0,
            vy: 0,
            radius,
            alpha,
            bucket,
            loose: true,
            settledAt: 0,
            returning: true,
            isIntro: true,
            returnStart: 0,
            returnFromX: startX,
            returnFromY: startY,
            delayMs,
          });
        }
      }

      particlesRef.current = grains;
      const rgb = theme === "dark" ? "244, 243, 239" : "12, 12, 14";
      const looseRgb = theme === "dark" ? "166, 165, 159" : "98, 97, 92";
      const bucketStyles = Array.from({ length: ALPHA_BUCKETS }, (_, b) => {
        const a = Math.min(1, (b + 0.5) / ALPHA_BUCKETS);
        return `rgba(${rgb}, ${a.toFixed(3)})`;
      });
      const looseBucketStyles = Array.from({ length: ALPHA_BUCKETS }, (_, b) => {
        const a = Math.min(1, (b + 0.5) / ALPHA_BUCKETS);
        return `rgba(${looseRgb}, ${a.toFixed(3)})`;
      });

      const floorY = cssH - 4;
      const g = 0.22;
      const healMs = 850;
      const rebuildMs = 920;
      const introMs = 1350;
      let introStartedAt: number | null = null;

      const settledBuckets: PortraitGrain[][] = Array.from({ length: ALPHA_BUCKETS }, () => []);
      const looseBuckets: PortraitGrain[][] = Array.from({ length: ALPHA_BUCKETS }, () => []);

      const tick = (frameNow: number) => {
        if (cancelled) return;
        if (introStartedAt === null) {
          introStartedAt = frameNow;
          const initList = particlesRef.current;
          for (let i = 0; i < initList.length; i++) {
            initList[i].returnStart = frameNow;
          }
        }

        ctx.clearRect(0, 0, cssW, cssH);

        for (let b = 0; b < ALPHA_BUCKETS; b++) {
          settledBuckets[b].length = 0;
          looseBuckets[b].length = 0;
        }

        const list = particlesRef.current;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];

          if (p.returning) {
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

          if (p.loose && !p.returning) {
            looseBuckets[p.bucket].push(p);
          } else {
            settledBuckets[p.bucket].push(p);
          }
        }

        for (let b = 0; b < ALPHA_BUCKETS; b++) {
          const group = settledBuckets[b];
          if (group.length > 0) {
            ctx.fillStyle = bucketStyles[b];
            ctx.beginPath();
            for (let i = 0; i < group.length; i++) {
              const p = group[i];
              ctx.moveTo(p.x + p.radius, p.y);
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            }
            ctx.fill();
          }

          const lGroup = looseBuckets[b];
          if (lGroup.length > 0) {
            ctx.fillStyle = looseBucketStyles[b];
            ctx.beginPath();
            for (let i = 0; i < lGroup.length; i++) {
              const p = lGroup[i];
              ctx.moveTo(p.x + p.radius, p.y);
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            }
            ctx.fill();
          }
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
        p.isIntro = false;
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
          className="object-contain grayscale contrast-[1.15]"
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
