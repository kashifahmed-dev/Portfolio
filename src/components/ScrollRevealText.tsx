"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  baseOpacity?: number;
}

function RevealWord({
  word,
  index,
  total,
  progress,
  baseOpacity,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  baseOpacity: number;
}) {
  const start = (index / Math.max(1, total)) * 0.72;
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [baseOpacity, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);

  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity, y }}
      className="mr-[0.28em] inline-block will-change-transform"
    >
      {word}
    </motion.span>
  );
}

/**
 * React Bits-inspired ScrollReveal:
 * Scroll-scrubbed word-by-word opacity & subtle lift reveal as the user reads down the page.
 */
export default function ScrollRevealText({
  text,
  className,
  baseOpacity = 0.2,
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 52%"],
  });

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(/\s+/);

  return (
    <p ref={ref} aria-label={text} className={cn("flex flex-wrap", className)}>
      {words.map((word, idx) => (
        <RevealWord
          key={`${idx}-${word}`}
          word={word}
          index={idx}
          total={words.length}
          progress={scrollYProgress}
          baseOpacity={baseOpacity}
        />
      ))}
    </p>
  );
}
