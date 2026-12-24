"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, easings } from "animejs";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface SplitTextProps {
  lines: string[];
  /** Tailwind classes for the <h1> heading itself. */
  headingClass?: string;
  /** Stagger step between letters, in ms. */
  step?: number;
}

/**
 * Splits each line into letters and runs a single orchestrated entrance with
 * animejs v5 (staggered opacity + y + blur). The resting (hidden) state is set
 * in CSS so there is no flash; we drive the reveal through the DOM only,
 * avoiding React state updates inside the effect. Under reduced motion the
 * letters simply appear.
 */
export default function SplitText({
  lines,
  headingClass,
  step = 1200 / Math.max(1, lines.join("").length),
}: SplitTextProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>(".st-letter"));
    if (letters.length === 0) return;

    // Reduced motion: snap straight to the final state, no choreography.
    if (reduced) {
      letters.forEach((l) => {
        l.style.opacity = "1";
        l.style.transform = "none";
        l.style.filter = "none";
      });
      return;
    }

    const outQuint = easings.eases.outQuint;
    const timer = animate(
      letters,
      {
        opacity: { from: 0, to: 1 },
        y: { from: 28, to: 0 },
        filter: { from: "blur(9px)", to: "blur(0px)" },
        duration: 1150,
        ease: outQuint,
        delay: stagger(step),
      } as never,
    );

    return () => {
      timer.pause();
    };
  }, [reduced, step]);

  return (
    <h1
      ref={rootRef}
      className={cn(
        "font-display font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-ink",
        "text-[15vw] sm:text-[13vw] md:text-[11vw] lg:text-[7.5vw] xl:text-[6.5vw] 2xl:text-[6.75rem]",
        "text-balance",
        headingClass,
      )}
    >
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className="block whitespace-nowrap">
          {line.split("").map((ch, j) => (
            <span key={j} className="st-letter inline-block">
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </span>
      ))}
      {/* Accessible, screen-reader-only version of the full headline. */}
      <span className="sr-only">{lines.join(" ")}</span>
    </h1>
  );
}
