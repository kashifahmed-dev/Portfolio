"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-+[]";

interface DecryptedTextProps {
  text: string;
  className?: string;
  intervalMs?: number;
  repeatEveryMs?: number;
}

/**
 * React Bits-inspired DecryptedText:
 * Automatically scrambles and resolves text on mount and on a subtle periodic cycle.
 */
export default function DecryptedText({
  text,
  className,
  intervalMs = 28,
  repeatEveryMs = 11000,
}: DecryptedTextProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(text);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reducedMotion || cycle === 0) return;

    let frame = 0;
    const total = text.length;
    const timer = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 1.4);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "—" || ch === "&") return ch;
          if (idx < revealed) return ch;
          return GLYPHS[(idx + frame * 3) % GLYPHS.length];
        })
        .join("");

      setDisplay(next);
      if (revealed >= total) {
        setDisplay(text);
        window.clearInterval(timer);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [text, intervalMs, reducedMotion, cycle]);

  useEffect(() => {
    if (reducedMotion || !repeatEveryMs) return;
    const loop = window.setInterval(() => {
      setCycle((c) => c + 1);
    }, repeatEveryMs);
    return () => window.clearInterval(loop);
  }, [reducedMotion, repeatEveryMs]);

  return (
    <span
      className={className}
      onMouseEnter={() => {
        if (!reducedMotion) setCycle((c) => c + 1);
      }}
    >
      {reducedMotion ? text : display}
    </span>
  );
}
