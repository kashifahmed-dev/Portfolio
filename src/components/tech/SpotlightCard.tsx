"use client";

import { useRef, useState, type ReactNode } from "react";
import BorderBeam from "./BorderBeam";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  withBeam?: boolean;
  beamDuration?: number;
  beamDelay?: number;
}

/**
 * Monochrome cursor-tracking spotlight card inspired by React Bits / Magic UI.
 * Illuminates a subtle radial silver-white sheen under the pointer while preserving
 * strict monochrome architectural contrast in both dark and light themes.
 */
export default function SpotlightCard({
  children,
  className = "",
  withBeam = false,
  beamDuration = 8,
  beamDelay = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-[6px] border border-[var(--rule-strong)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--ink)]/50 ${className}`}
    >
      {withBeam && <BorderBeam duration={beamDuration} delay={beamDelay} />}

      {/* Monochrome cursor spotlight sheen (theme-aware) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, var(--spotlight), transparent 65%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
