"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface StrokeTextProps {
  text: string;
  className?: string;
  durationSec?: number;
}

/**
 * React Bits-inspired StrokeText:
 * Architectural monochrome hairline outline that sweeps into solid ink on scroll.
 */
export default function StrokeText({
  text,
  className,
  durationSec = 0.95,
}: StrokeTextProps) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (reduced) {
      setFilled(true);
      return;
    }

    const el = rootRef.current;
    if (!el) return;

    let timer: number | undefined;
    const triggerFill = () => {
      if (timer !== undefined) return;
      timer = window.setTimeout(() => setFilled(true), 140);
    };

    if (typeof IntersectionObserver === "undefined") {
      triggerFill();
      return () => {
        if (timer !== undefined) window.clearTimeout(timer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerFill();
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      triggerFill();
      observer.disconnect();
    }

    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [reduced]);

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      ref={rootRef}
      aria-label={text}
      className={cn("relative inline-block select-text", className)}
    >
      {/* Persistent architectural hairline stroke base */}
      <span
        aria-hidden="true"
        style={{
          WebkitTextStroke: "1.2px var(--ink)",
          color: "transparent",
          opacity: 0.42,
        }}
        className="block"
      >
        {text}
      </span>

      {/* Solid monochrome ink sweep-fill overlay */}
      <span
        aria-hidden="true"
        style={{
          clipPath: filled ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
          transition: `clip-path ${durationSec}s cubic-bezier(0.22, 1, 0.36, 1)`,
        }}
        className="pointer-events-none absolute inset-0 block text-[var(--ink)] will-change-[clip-path]"
      >
        {text}
      </span>
    </span>
  );
}
