"use client";

import { useEffect, useState } from "react";

const TICKS = Array.from({ length: 41 }, (_, i) => i);
const SECTIONS = [
  { id: "hero", label: "HERO_01", pos: 12 },
  { id: "systems", label: "SYSTEMS_02", pos: 38 },
  { id: "stack", label: "STACK_03", pos: 64 },
  { id: "about", label: "ABOUT_04", pos: 88 },
];

export default function DraftingRulerScrollbar() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setPercent(0);
        return;
      }
      const next = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setPercent(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const formatted = String(percent).padStart(3, "0") + "%";
  const indicatorTop = 8 + (percent / 100) * 82;

  return (
    <aside
      aria-hidden="true"
      className="fixed right-0 top-[68px] bottom-0 z-30 hidden w-[56px] select-none flex-col justify-between border-l border-[var(--rule)] bg-[var(--bg)] lg:flex"
    >
      {/* Tick ruler track */}
      <div className="relative flex-1 overflow-hidden">
        <div className="absolute inset-y-4 right-0 flex w-[18px] flex-col justify-between">
          {TICKS.map((tick) => {
            const isMajor = tick % 10 === 0;
            const isMid = tick % 5 === 0 && !isMajor;
            return (
              <div key={tick} className="relative flex items-center justify-end">
                {isMajor && (
                  <span className="mr-1.5 font-mono text-[9px] tabular-nums text-[var(--subtle)]">
                    {tick * 2.5 === 100 ? "100" : Math.round((tick / 40) * 100)}
                  </span>
                )}
                <span
                  className={
                    isMajor
                      ? "h-px w-[12px] bg-[var(--rule-strong)]"
                      : isMid
                        ? "h-px w-[8px] bg-[var(--rule)]"
                        : "h-px w-[5px] bg-[var(--rule)] opacity-60"
                  }
                />
              </div>
            );
          })}
        </div>

        {/* Section markers */}
        {SECTIONS.map((sec, idx) => (
          <span
            key={sec.id}
            style={{ top: `${sec.pos}%` }}
            className={`absolute left-[11px] -translate-y-1/2 origin-left rotate-90 font-mono text-[9px] tracking-[0.14em] ${
              idx === 0 ? "text-[var(--ink)]" : "text-[var(--subtle)]"
            }`}
          >
            {sec.label}
          </span>
        ))}

        {/* Live thumb + percentage indicator */}
        <div
          style={{ top: `${indicatorTop}%` }}
          className="pointer-events-none absolute right-0 left-0 -translate-y-1/2 transition-[top] duration-100 ease-out"
        >
          <div className="flex items-center justify-end gap-1.5 pr-1">
            <span className="bg-[var(--bg)] px-1 font-mono text-[9px] font-medium tabular-nums text-[var(--ink)]">
              {formatted}
            </span>
            <span className="h-[2px] w-[14px] bg-[var(--ink)]" />
          </div>
        </div>
      </div>
    </aside>
  );
}
