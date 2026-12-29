"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface ScrollFloatProps {
  text: string;
  className?: string;
}

function FloatChar({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = Math.min(0.42, (index / Math.max(1, total)) * 0.42);
  const end = Math.min(1, start + 0.52);

  const y = useTransform(progress, [start, end], [42, 0]);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scaleY = useTransform(progress, [start, end], [1.45, 1]);
  const scaleX = useTransform(progress, [start, end], [0.88, 1]);

  return (
    <motion.span
      aria-hidden="true"
      style={{ y, opacity, scaleY, scaleX, transformOrigin: "50% 100%" }}
      className="inline-block will-change-transform"
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

/**
 * React Bits-inspired ScrollFloat:
 * True scroll-linked character float & vertical stretch settle powered by motion/react useScroll.
 */
export default function ScrollFloat({ text, className }: ScrollFloatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 58%"],
  });

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span
      ref={ref}
      aria-label={text}
      className={cn("inline-flex flex-wrap overflow-hidden pb-1 text-[var(--ink)]", className)}
    >
      {chars.map((char, idx) => (
        <FloatChar
          key={`${idx}-${char}`}
          char={char}
          index={idx}
          total={chars.length}
          progress={scrollYProgress}
        />
      ))}
    </span>
  );
}
