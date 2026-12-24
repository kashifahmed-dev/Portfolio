"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useMonochromeTheme } from "@/app/components/PortfolioShell";

interface HeroBackdropProps {
  activeNode: string | null;
}

const LEFT_BEAMS = [
  { id: "ts", d: "M 265 182 L 352 182 L 424 236", cx: 424, cy: 236, delay: "0s" },
  { id: "react", d: "M 245 332 L 336 332 L 378 356", cx: 378, cy: 356, delay: "0.9s" },
  { id: "js", d: "M 245 482 L 336 482 L 378 456", cx: 378, cy: 456, delay: "1.8s" },
  { id: "nextjs", d: "M 265 632 L 352 632 L 424 576", cx: 424, cy: 576, delay: "2.7s" },
];

const RIGHT_BEAMS = [
  { id: "csharp", d: "M 1175 182 L 1088 182 L 1016 236", cx: 1016, cy: 236, delay: "0.45s" },
  { id: "python", d: "M 1195 332 L 1104 332 L 1062 356", cx: 1062, cy: 356, delay: "1.35s" },
  { id: "electron", d: "M 1195 482 L 1104 482 L 1062 456", cx: 1062, cy: 456, delay: "2.25s" },
  { id: "mcp", d: "M 1175 632 L 1088 632 L 1016 576", cx: 1016, cy: 576, delay: "3.15s" },
];

/**
 * Combines React Bits DotGrid + Radar concentric drafting rings
 * with Magic UI-inspired AnimatedBeam light pulses connecting all 8 tech nodes.
 */
export default function HeroBackdrop({ activeNode }: HeroBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useMonochromeTheme();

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

          // Subtle autonomous traveling wave across the blueprint dot field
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

  return (
    <>
      {/* React Bits-inspired interactive monochrome DotGrid */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      />

      {/* Concentric rotating Radar drafting rings + AnimatedBeam leader pulses */}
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

        {/* Left & Right AnimatedBeam leader lines (desktop) */}
        <g className="hidden lg:block">
          {[...LEFT_BEAMS, ...RIGHT_BEAMS].map((beam) => {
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
                {/* Anchor ring node */}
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
        </g>
      </svg>
    </>
  );
}
