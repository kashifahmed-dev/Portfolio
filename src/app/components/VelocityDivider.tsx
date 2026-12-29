"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import ScrollVelocity from "@/components/ScrollVelocity";

interface VelocityDividerProps {
  texts: string[];
  label: string;
  velocity?: number;
  className?: string;
}

export default function VelocityDivider({
  texts,
  label,
  velocity = 44,
  className = "",
}: VelocityDividerProps) {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: "80px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = !paused && inView;

  return (
    <div
      ref={rootRef}
      aria-label={label}
      className={`relative w-full overflow-hidden border-y border-[var(--rule)] bg-[var(--surface)]/55 py-5 sm:py-7 ${className}`}
    >
      {/* Subtle architectural corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1.5 font-mono text-[10px] text-[var(--subtle)] sm:left-5"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-3 font-mono text-[10px] text-[var(--subtle)] sm:right-5"
      >
        +
      </span>

      <ScrollVelocity
        texts={texts}
        velocity={active ? velocity : 0}
        numCopies={5}
        separator="·"
        gap={36}
        outlineAlternate
        fadeEdges
        pauseOnHover
        draggable
        skewWithVelocity={active ? 7 : 0}
        scaleWithVelocity={active ? 0.04 : 0}
        className="font-mono text-[clamp(1.65rem,3.6vw,3.1rem)] font-semibold uppercase tracking-[0.06em] text-[var(--ink)]/90"
        parallaxClassName="py-1"
      />

      {/* WCAG 2.2.2 accessible pause/play control */}
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Resume scrolling banner" : "Pause scrolling banner"}
        className="absolute right-3 top-2.5 z-20 inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--bg)]/90 px-2 font-mono text-[9.5px] tracking-[0.12em] text-[var(--muted)] backdrop-blur-sm transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] sm:right-5"
      >
        {paused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
        <span className="hidden sm:inline">{paused ? "PLAY" : "PAUSE"}</span>
      </button>
    </div>
  );
}
