"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useMonochromeTheme } from "@/app/components/PortfolioShell";

interface HeroBackdropProps {
  activeNode: string | null;
}

interface MeasuredBeam {
  id: string;
  d: string;
  sx: number;
  sy: number;
  cx: number;
  cy: number;
  delay: string;
}

const BEAM_DELAYS: Record<string, string> = {
  ts: "0s",
  react: "0.9s",
  js: "1.8s",
  nextjs: "2.7s",
  csharp: "0.45s",
  python: "1.35s",
  electron: "2.25s",
  mcp: "3.15s",
};

/**
 * Combines React Bits DotGrid + Radar concentric drafting rings
 * with Magic UI-inspired AnimatedBeam light pulses connecting all 8 tech nodes.
 */
export default function HeroBackdrop({ activeNode }: HeroBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useMonochromeTheme();
  const [heroSize, setHeroSize] = useState({ w: 0, h: 0 });
  const [beams, setBeams] = useState<MeasuredBeam[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const rgb = theme === "dark" ? "244, 243, 239" : "10, 10, 10";
    const gap = 30;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const maxR = 160;
      const maxRSq = maxR * maxR;

      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const dx = x - px;
          const dy = y - py;
          const distSq = dx * dx + dy * dy;

          const wave = reducedMotion ? 0 : Math.sin(x * 0.008 + y * 0.006 - t * 1.15) * 0.5 + 0.5;
          let alpha = 0.055 + wave * 0.055;
          let r = 0.85;

          if (!reducedMotion && distSq < maxRSq) {
            const boost = 1 - Math.sqrt(distSq) / maxR;
            alpha += boost * 0.34;
            r += boost * 0.9;
          }

          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, theme]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    if (!section) return;

    const measure = () => {
      const sRect = section.getBoundingClientRect();
      const w = sRect.width;
      const h = sRect.height;
      if (w <= 0 || h <= 0) return;

      setHeroSize({ w, h });

      const scale = Math.max(w / 1440, h / 820);
      const radarCx = w / 2;
      const radarCy = h / 2 + (405 - 410) * scale;
      const candidateRings = [348 * scale, 292 * scale, 248 * scale];

      const nodes = section.querySelectorAll<HTMLElement>("[data-tech-node]");
      const next: MeasuredBeam[] = [];

      nodes.forEach((el) => {
        const id = el.dataset.techNode;
        const side = el.dataset.techSide;
        if (!id || (side !== "left" && side !== "right")) return;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        let floatY = 0;
        const floatParent = el.closest<HTMLElement>(".animate-node-float");
        if (floatParent) {
          const tf = window.getComputedStyle(floatParent).transform;
          if (tf && tf !== "none") {
            floatY = new DOMMatrix(tf).m42;
          }
        }

        const sy = rect.top - sRect.top + rect.height / 2 - floatY;
        const sx =
          side === "left"
            ? rect.right - sRect.left + 8
            : rect.left - sRect.left - 8;

        let cx = sx;
        let cy = sy;
        let matched = false;

        for (const ringR of candidateRings) {
          const rawTargetY = sy + (radarCy - sy) * 0.22;
          const maxDy = ringR * 0.88;
          const clampedDy = Math.max(-maxDy, Math.min(maxDy, rawTargetY - radarCy));
          const dxRing = Math.sqrt(Math.max(0, ringR * ringR - clampedDy * clampedDy));
          const endX = side === "left" ? radarCx - dxRing : radarCx + dxRing;
          const avail = side === "left" ? endX - sx : sx - endX;
          if (avail >= 36) {
            cx = endX;
            cy = radarCy + clampedDy;
            matched = true;
            break;
          }
        }

        if (!matched) {
          const fallbackLen = Math.max(24, Math.abs(radarCx - sx) * 0.35);
          cx = side === "left" ? sx + fallbackLen : sx - fallbackLen;
          cy = sy;
        }

        const elbowX = sx + (cx - sx) * 0.56;
        const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${elbowX.toFixed(1)} ${sy.toFixed(1)} L ${cx.toFixed(1)} ${cy.toFixed(1)}`;

        next.push({
          id,
          d,
          sx,
          sy,
          cx,
          cy,
          delay: BEAM_DELAYS[id] ?? "0s",
        });
      });

      setBeams(next);
    };

    let rafId = requestAnimationFrame(measure);
    const onResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(section);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <>
      {/* React Bits-inspired interactive monochrome DotGrid */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      />

      {/* Concentric rotating Radar drafting rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="radarSweepGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.12" />
            <stop offset="65%" stopColor="var(--ink)" stopOpacity="0.03" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle radial spotlight behind center portrait */}
        <circle cx="720" cy="405" r="320" fill="url(#radarSweepGrad)" />

        {/* Static precision rings */}
        <circle cx="720" cy="405" r="248" fill="none" stroke="var(--ring)" strokeWidth="1" />
        <circle cx="720" cy="405" r="468" fill="none" stroke="var(--ring)" strokeWidth="1" />
        <circle cx="720" cy="405" r="590" fill="none" stroke="var(--rule)" strokeWidth="1" opacity="0.45" />

        {/* Auto-rotating Radar dashed drafting rings */}
        <circle
          cx="720"
          cy="405"
          r="348"
          fill="none"
          stroke="var(--rule-strong)"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="animate-radar-cw"
        />
        <circle
          cx="720"
          cy="405"
          r="292"
          fill="none"
          stroke="var(--rule)"
          strokeWidth="1"
          strokeDasharray="18 28 2 14"
          className="animate-radar-ccw"
        />

        {/* Rotating radar calibration ticks */}
        <g className="animate-radar-cw">
          <line x1="720" y1="52" x2="720" y2="68" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <line x1="720" y1="742" x2="720" y2="758" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <line x1="367" y1="405" x2="383" y2="405" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <line x1="1057" y1="405" x2="1073" y2="405" stroke="var(--rule-strong)" strokeWidth="1.2" />
        </g>

        {/* Horizontal & diagonal drafting axes */}
        <line x1="56" y1="405" x2="1384" y2="405" stroke="var(--rule)" strokeWidth="1" strokeDasharray="2 7" />
        <line x1="270" y1="24" x2="1170" y2="786" stroke="var(--rule)" strokeWidth="1" strokeDasharray="2 7" opacity="0.55" />
        <line x1="1170" y1="24" x2="270" y2="786" stroke="var(--rule)" strokeWidth="1" strokeDasharray="2 7" opacity="0.55" />
      </svg>

      {/* Dynamically aligned AnimatedBeam leader lines (desktop) */}
      {heroSize.w > 0 && heroSize.h > 0 && beams.length > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${heroSize.w} ${heroSize.h}`}
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          {beams.map((beam) => {
            const isHot = activeNode === beam.id;
            return (
              <g key={beam.id}>
                {/* Base hairline track */}
                <path
                  d={beam.d}
                  fill="none"
                  stroke={isHot ? "var(--ink)" : "var(--rule-strong)"}
                  strokeWidth={isHot ? "1.35" : "1"}
                  opacity={isHot ? 0.95 : 0.65}
                />
                {/* Automatic traveling light pulse */}
                <path
                  d={beam.d}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="animate-svg-beam"
                  style={
                    {
                      "--pulse-duration": "3.8s",
                      "--pulse-delay": beam.delay,
                    } as React.CSSProperties
                  }
                />
                {/* Box-side connector dot */}
                <circle
                  cx={beam.sx}
                  cy={beam.sy}
                  r={isHot ? "3" : "2"}
                  fill={isHot ? "var(--ink)" : "var(--rule-strong)"}
                  opacity={isHot ? 0.95 : 0.75}
                />
                {/* Radar-side anchor ring node */}
                <circle
                  cx={beam.cx}
                  cy={beam.cy}
                  r={isHot ? "4" : "2.6"}
                  fill={isHot ? "var(--ink)" : "var(--muted)"}
                />
                <circle
                  cx={beam.cx}
                  cy={beam.cy}
                  r={isHot ? "8" : "5.5"}
                  fill="none"
                  stroke="var(--rule-strong)"
                  strokeWidth="1"
                  opacity={isHot ? 0.9 : 0.45}
                />
              </g>
            );
          })}
        </svg>
      )}
    </>
  );
}