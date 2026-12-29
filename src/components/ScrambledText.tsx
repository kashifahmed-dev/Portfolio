"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface ScrambledTextProps {
  text: string;
  className?: string;
  radius?: number;
  scrambleChars?: string;
}

const DEFAULT_CHARS = ".:/+-_#";

/**
 * React Bits-inspired ScrambledText:
 * Pointer-proximity monochrome glyph scramble for paragraphs.
 * Zero CPU when idle, zero scramble flash on load, and prefers-reduced-motion safe.
 */
export default function ScrambledText({
  text,
  className,
  radius = 88,
  scrambleChars = DEFAULT_CHARS,
}: ScrambledTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const charSpansRef = useRef<HTMLSpanElement[]>([]);
  const timersRef = useRef<Map<number, number>>(new Map());
  const reduced = usePrefersReducedMotion();

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current.clear();
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLParagraphElement>) => {
      if (reduced) return;
      const spans = charSpansRef.current;
      const rSq = radius * radius;
      const px = e.clientX;
      const py = e.clientY;

      for (let i = 0; i < spans.length; i++) {
        const span = spans[i];
        if (!span) continue;
        const orig = span.dataset.char;
        if (!orig || orig === " ") continue;

        const rect = span.getBoundingClientRect();
        const dx = px - (rect.left + rect.width * 0.5);
        const dy = py - (rect.top + rect.height * 0.5);
        const distSq = dx * dx + dy * dy;

        if (distSq < rSq) {
          const proximity = 1 - Math.sqrt(distSq) / radius;
          if (Math.random() < 0.35 + proximity * 0.45) {
            const glyph =
              scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
            span.textContent = glyph;

            const existing = timersRef.current.get(i);
            if (existing) window.clearTimeout(existing);

            const restoreDelay = Math.round(110 + proximity * 240);
            const timerId = window.setTimeout(() => {
              span.textContent = orig;
              timersRef.current.delete(i);
            }, restoreDelay);
            timersRef.current.set(i, timerId);
          }
        }
      }
    },
    [radius, scrambleChars, reduced]
  );

  const handlePointerLeave = useCallback(() => {
    clearAllTimers();
    const spans = charSpansRef.current;
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      if (span && span.dataset.char) {
        span.textContent = span.dataset.char;
      }
    }
  }, [clearAllTimers]);

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(" ");
  let charIndex = 0;

  return (
    <p
      ref={containerRef}
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("cursor-default", className)}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} aria-hidden="true" className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch) => {
            const idx = charIndex++;
            return (
              <span
                key={idx}
                data-char={ch}
                ref={(el) => {
                  if (el) charSpansRef.current[idx] = el;
                }}
                className="inline-block"
              >
                {ch}
              </span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}
