"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useMonochromeTheme } from "./PortfolioShell";

interface StippleDot {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  ambient: boolean;
  phase: number;
  speed: number;
}

const PORTRAIT_SOURCES = ["/portrait-cutout.png", "/portrait.jpg"];

/**
 * Organic circular stipple / silver-halide grain portrait compiler.
 * Eliminates boxy grid squares by using jittered subpixel circular arcs
 * that compile smoothly into the sharp monochrome portrait and drift softly.
 */
export default function GrainPortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useMonochromeTheme();
  const [resolvedSrc, setResolvedSrc] = useState<string>("/portrait.jpg");
  const [compiled, setCompiled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let revealTimeout = 0;

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    const initCanvas = (loadedImg: HTMLImageElement) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = 540;
      const cssH = 540;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // High-resolution offscreen sampling
      const sampleW = 190;
      const sampleH = 190;
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      const scale = Math.min(sampleW / loadedImg.width, sampleH / loadedImg.height);
      const drawW = loadedImg.width * scale;
      const drawH = loadedImg.height * scale;
      const ox = (sampleW - drawW) / 2;
      const oy = (sampleH - drawH) / 2 + 4;
      octx.drawImage(loadedImg, ox, oy, drawW, drawH);

      const { data } = octx.getImageData(0, 0, sampleW, sampleH);
      const cornerAlpha = data[3];
      const cornerLum = 0.299 * data[0] + 0.587 * data[1] + 0.114 * data[2];
      const hasTransparency = cornerAlpha < 200;
      const isWhiteBg = !hasTransparency && cornerLum > 225;
      const isDarkBg = !hasTransparency && cornerLum < 32;

      const dots: StippleDot[] = [];

      // Stochastic blue-noise-like stipple sampling (zero boxy grid artifacts)
      const targetSamples = 11500;
      for (let s = 0; s < targetSamples; s++) {
        const px = Math.floor(Math.random() * sampleW);
        const py = Math.floor(Math.random() * sampleH);
        const idx = (py * sampleW + px) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];

        if (a < 45) continue;

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (isWhiteBg && lum > 236) continue;
        if (isDarkBg && lum < 20) continue;

        // Soft elliptical mask so non-cutout images blend naturally
        const nx = (px - sampleW / 2) / (sampleW * 0.45);
        const ny = (py - sampleH * 0.48) / (sampleH * 0.5);
        const radial = nx * nx + ny * ny;
        if (!hasTransparency && radial > 0.96) continue;

        const normLum = lum / 255;
        const weight = theme === "dark" ? normLum : 1 - normLum;

        // Probabilistic acceptance keeps dark tones airy and highlights luminous
        if (Math.random() > weight * 0.82) continue;

        // Subpixel jitter eliminates any lattice/boxy pattern
        const hx = ((px + (Math.random() - 0.5) * 1.4) / sampleW) * cssW;
        const hy = ((py + (Math.random() - 0.5) * 1.4) / sampleH) * cssH;

        // Start scattered along an organic diagonal particle stream
        const angle = -0.52 + (Math.random() - 0.5) * 0.85;
        const dist = 70 + Math.random() * 230;
        const dir = Math.random() > 0.5 ? 1 : -1;

        dots.push({
          hx,
          hy,
          x: hx + Math.cos(angle) * dist * dir,
          y: hy + Math.sin(angle) * dist * dir,
          vx: 0,
          vy: 0,
          radius: 0.48 + weight * 0.72,
          alpha: Math.min(0.86, 0.16 + weight * 0.68),
          ambient: false,
          phase: Math.random() * Math.PI * 2,
          speed: 0.45 + Math.random() * 0.55,
        });

        if (dots.length >= 2600) break;
      }

      // Flowing diagonal silver dust aura particles behind & around the shoulders
      for (let k = 0; k < 340; k++) {
        const t = Math.random();
        const spread = (Math.random() - 0.5) * 135;
        const hx = 28 + t * (cssW - 56) + spread * 0.6;
        const hy = cssH * 0.78 - t * (cssH * 0.56) + spread * 0.85;
        dots.push({
          hx,
          hy,
          x: hx + (Math.random() - 0.5) * 120,
          y: hy + (Math.random() - 0.5) * 120,
          vx: 0,
          vy: 0,
          radius: 0.42 + Math.random() * 0.78,
          alpha: 0.12 + Math.random() * 0.34,
          ambient: true,
          phase: Math.random() * Math.PI * 2,
          speed: 0.35 + Math.random() * 0.65,
        });
      }

      // Fade in the crisp photographic portrait underneath as particles compile
      revealTimeout = window.setTimeout(() => {
        if (!cancelled) setCompiled(true);
      }, 650);

      const startTime = performance.now();
      const rgb = theme === "dark" ? "244, 243, 239" : "10, 10, 10";

      const render = (now: number) => {
        if (cancelled) return;
        const elapsed = (now - startTime) / 1000;
        ctx.clearRect(0, 0, cssW, cssH);

        const ptr = pointerRef.current;
        const radius = 88;
        const radiusSq = radius * radius;

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];

          // Gentle autonomous micro-shimmer on ambient dust; crisp lock on portrait stipples
          const tx = d.ambient
            ? d.hx + Math.sin(elapsed * d.speed + d.phase) * 14
            : d.hx + Math.sin(elapsed * 0.9 + d.phase) * 0.55;
          const ty = d.ambient
            ? d.hy + Math.cos(elapsed * d.speed * 0.85 + d.phase) * 10
            : d.hy + Math.cos(elapsed * 0.9 + d.phase) * 0.55;

          const spring = d.ambient ? 0.022 : 0.068;
          d.vx += (tx - d.x) * spring;
          d.vy += (ty - d.y) * spring;

          if (ptr.active) {
            const dx = d.x - ptr.x;
            const dy = d.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = ((radius - dist) / radius) * 4.2;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
            }
          }

          d.vx *= 0.83;
          d.vy *= 0.83;
          d.x += d.vx;
          d.y += d.vy;

          // Circular subpixel grain dots (never boxy squares)
          ctx.fillStyle = `rgba(${rgb}, ${d.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        rafId = requestAnimationFrame(render);
      };

      rafId = requestAnimationFrame(render);
    };

    const tryLoad = (index: number) => {
      if (index >= PORTRAIT_SOURCES.length) return;
      img.onload = () => {
        if (cancelled) return;
        setResolvedSrc(PORTRAIT_SOURCES[index]);
        if (reducedMotion) {
          setCompiled(true);
          return;
        }
        initCanvas(img);
      };
      img.onerror = () => {
        if (!cancelled) tryLoad(index + 1);
      };
      img.src = PORTRAIT_SOURCES[index];
    };

    tryLoad(0);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (revealTimeout) window.clearTimeout(revealTimeout);
    };
  }, [reducedMotion, theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 540 / rect.width;
    const scaleY = 540 / rect.height;
    pointerRef.current = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div className="relative mx-auto flex h-[350px] w-[350px] items-center justify-center sm:h-[450px] sm:w-[450px] lg:h-[530px] lg:w-[530px]">
      {/* High-clarity monochrome portrait that resolves smoothly as circular grain compiles */}
      <div
        className="pointer-events-none relative h-[82%] w-[82%] select-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 68% 74% at 50% 42%, black 56%, transparent 94%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 74% at 50% 42%, black 56%, transparent 94%)",
        }}
      >
        <Image
          src={resolvedSrc}
          alt="Monochrome grain-compiled portrait of Kashif Ahmead"
          fill
          priority
          sizes="(max-width: 640px) 290px, (max-width: 1024px) 370px, 435px"
          className={`object-contain object-top grayscale contrast-[1.18] transition-all duration-1000 ${
            reducedMotion
              ? "opacity-92 blur-0"
              : compiled
                ? "opacity-82 blur-0"
                : "opacity-0 blur-[6px]"
          }`}
        />
      </div>

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full cursor-crosshair"
        />
      )}
    </div>
  );
}
