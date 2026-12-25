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
  scatterX: number;
  scatterY: number;
  scrollDelay: number;
}

const PORTRAIT_SRC = "/portrait-cutout.png";
const ALPHA_BUCKETS = 16;

export default function GrainPortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PortraitGrain[]>([]);
  const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const scrollTargetRef = useRef(0);
  const scrollCurrentRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useMonochromeTheme();

  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;
    let rafId = 0;
    const updateScrollTarget = () => {
      const y = window.scrollY || 0;
      scrollTargetRef.current = Math.max(0, Math.min(1, (y - 30) / 820));
    };
    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const cssW = 560;
      const cssH = 560;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sampleW = 260;
      const sampleH = 260;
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
      const step = 1.62;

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
          const dist = 190 + Math.random() * 290;
          const startX = homeX + Math.cos(angle) * dist;
          const startY = homeY + Math.sin(angle) * dist;

          const radius = 0.64 + tone * 0.88;
          const alpha = Math.min(0.98, 0.2 + tone * 0.78);
          const bucket = Math.min(
            ALPHA_BUCKETS - 1,
            Math.max(0, Math.floor(alpha * ALPHA_BUCKETS))
          );

          const normDist = Math.min(
            1,
            Math.hypot(homeX - centerX, homeY - centerY) / (cssW * 0.5)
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
            bucket,
            loose: true,
            settledAt: 0,
            returning: true,
            isIntro: true,
            returnStart: 0,
            returnFromX: startX,
            returnFromY: startY,
            delayMs,
            scatterX: Math.cos(angle) * (85 + Math.random() * 175),
            scatterY: Math.sin(angle) * (75 + Math.random() * 155) - (12 + Math.random() * 40),
            scrollDelay: (1 - normDist) * 0.34 + Math.random() * 0.1,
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
      const introMs = 1750;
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

        scrollCurrentRef.current += (scrollTargetRef.current - scrollCurrentRef.current) * 0.12;
        if (Math.abs(scrollTargetRef.current - scrollCurrentRef.current) < 0.0005) {
          scrollCurrentRef.current = scrollTargetRef.current;
        }
        const scrollScatter = scrollCurrentRef.current;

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
          } else if (scrollScatter > 0.002) {
            const localT = Math.max(0, Math.min(1, (scrollScatter - p.scrollDelay) / Math.max(0.15, 1 - p.scrollDelay)));
            const easedS = localT * localT * (3 - 2 * localT);
            const fadeBucket = Math.max(0, Math.floor(p.bucket * (1 - easedS * 0.52)));
            if (easedS > 0.06) {
              looseBuckets[fadeBucket].push(p);
            } else {
              settledBuckets[p.bucket].push(p);
            }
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
              let dx = p.x;
              let dy = p.y;
              let dr = p.radius;
              if (scrollScatter > 0.002 && !(p.loose && !p.returning)) {
                const localT = Math.max(0, Math.min(1, (scrollScatter - p.scrollDelay) / Math.max(0.15, 1 - p.scrollDelay)));
                const easedS = localT * localT * (3 - 2 * localT);
                dx += p.scatterX * easedS;
                dy += p.scatterY * easedS;
                dr = p.radius * (1 - easedS * 0.3);
              }
              ctx.moveTo(dx + dr, dy);
              ctx.arc(dx, dy, dr, 0, Math.PI * 2);
            }
            ctx.fill();
          }

          const lGroup = looseBuckets[b];
          if (lGroup.length > 0) {
            ctx.fillStyle = looseBucketStyles[b];
            ctx.beginPath();
            for (let i = 0; i < lGroup.length; i++) {
              const p = lGroup[i];
              let dx = p.x;
              let dy = p.y;
              let dr = p.radius;
              if (scrollScatter > 0.002 && !(p.loose && !p.returning)) {
                const localT = Math.max(0, Math.min(1, (scrollScatter - p.scrollDelay) / Math.max(0.15, 1 - p.scrollDelay)));
                const easedS = localT * localT * (3 - 2 * localT);
                dx += p.scatterX * easedS;
                dy += p.scatterY * easedS;
                dr = p.radius * (1 - easedS * 0.3);
              }
              ctx.moveTo(dx + dr, dy);
              ctx.arc(dx, dy, dr, 0, Math.PI * 2);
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
      window.removeEventListener("scroll", updateScrollTarget);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (reducedMotion || scrollTargetRef.current > 0.22) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 560 / rect.width;
    const scaleY = 560 / rect.height;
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
    const cx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 560;
    const cy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 560;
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
      className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center overflow-visible sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px] xl:h-[460px] xl:w-[460px]"
      title={reducedMotion ? undefined : "Swipe or click to break and reform the grain portrait"}
    >
      {reducedMotion ? (
        <Image
          src={PORTRAIT_SRC}
          alt="Monochrome portrait of Kashif Ahmead"
          fill
          priority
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
          className="h-full w-full cursor-crosshair overflow-visible"
        />
      )}
    </div>
  );
}
