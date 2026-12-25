"use client";

import CountUp from "@/components/CountUp";
import { AnimeStaggerGrid } from "./ScrollReveal";

const METRICS = [
  {
    code: "IDX_01",
    value: 4,
    suffix: "+",
    label: "Pinned Public Builds",
    detail: "Verified on github.com/kashifahmed-dev",
  },
  {
    code: "IDX_02",
    value: 18,
    suffix: "+",
    label: "Production Technologies",
    detail: "TypeScript, Next.js 16, C# .NET 10, Prisma",
  },
  {
    code: "IDX_03",
    value: 3,
    suffix: " TIER",
    label: "Flagship Architecture",
    detail: "Next.js UI · WS Relay · Windows Agent",
  },
  {
    code: "IDX_04",
    value: 2026,
    suffix: "",
    label: "Internship Availability",
    detail: "Remote & Dehradun · Full-Stack / Systems",
  },
] as const;

export default function MetricsStrip() {
  return (
    <section
      aria-label="Engineering telemetry metrics"
      className="relative w-full border-t border-[var(--rule)] bg-[var(--bg)] px-4 py-10 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <AnimeStaggerGrid
          staggerMs={80}
          y={18}
          className="grid grid-cols-1 divide-y divide-[var(--rule)] border border-[var(--rule-strong)] bg-[var(--surface)]/65 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {METRICS.map((item) => (
            <div
              key={item.code}
              data-anime-item
              className="group relative flex flex-col justify-between gap-4 p-6 transition-colors duration-300 hover:bg-[var(--surface)] sm:border-b sm:border-[var(--rule)] sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:[&:nth-child(odd)]:border-r-0"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.16em] text-[var(--subtle)]">
                <span>{item.code}</span>
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-90">
                  +
                </span>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--ink)]">
                  <CountUp
                    to={item.value}
                    duration={1.55}
                    mode="roll"
                    easing="expo"
                    suffix={item.suffix}
                    replayOnHover
                  />
                </div>
                <div className="pt-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]">
                  {item.label}
                </div>
                <p className="text-[12.5px] leading-[1.45] text-[var(--muted)]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </AnimeStaggerGrid>
      </div>
    </section>
  );
}
