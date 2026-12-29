"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface FoldTextProps {
  text: string;
  className?: string;
  by?: "letters" | "words";
  staggerSec?: number;
  durationSec?: number;
}

/**
 * React Bits-inspired FoldText:
 * 3D perspective hinge fold-in per character or word when scrolling into view.
 */
export default function FoldText({
  text,
  className,
  by = "letters",
  staggerSec = 0.032,
  durationSec = 0.62,
}: FoldTextProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const tokens =
    by === "words"
      ? text.split(" ").map((w, i, arr) => (i < arr.length - 1 ? `${w}\u00A0` : w))
      : Array.from(text);

  return (
    <span
      aria-label={text}
      className={cn("inline-flex flex-wrap [perspective:900px]", className)}
    >
      {tokens.map((token, idx) => (
        <motion.span
          key={`${idx}-${token}`}
          aria-hidden="true"
          initial={{
            rotateX: -88,
            opacity: 0,
            y: 12,
          }}
          whileInView={{
            rotateX: 0,
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{
            duration: durationSec,
            delay: idx * staggerSec,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: "50% 100%" }}
          className="inline-block will-change-transform"
        >
          {token === " " ? "\u00A0" : token}
        </motion.span>
      ))}
    </span>
  );
}
