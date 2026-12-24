"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BorderBeamProps {
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Magic UI-inspired monochrome BorderBeam:
 * A crisp silver-white light segment orbiting the 1px border of any container.
 */
export default function BorderBeam({
  duration = 6,
  delay = 0,
  className,
}: BorderBeamProps) {
  const style = {
    "--beam-duration": `${duration}s`,
    "--beam-delay": `${delay}s`,
  } as CSSProperties;

  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        className
      )}
    >
      <span
        className="animate-border-beam absolute -inset-[120%] opacity-80"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg 300deg, var(--beam-dim) 325deg, var(--beam) 352deg, transparent 360deg)",
        }}
      />
      <span className="absolute inset-[1px] rounded-[inherit] bg-[var(--surface)]" />
    </span>
  );
}
