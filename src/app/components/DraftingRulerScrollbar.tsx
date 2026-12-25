"use client";

import { useEffect, useState } from "react";

const TICKS = Array.from({ length: 41 }, (_, i) => i);
const SECTIONS = [
  { id: "hero", label: "01 HERO" },
  { id: "projects", label: "02 WORK" },
  { id: "stack", label: "03 STACK" },
  { id: "decisions", label: "04 NOTES" },
  { id: "about", label: "05 ABOUT" },
  { id: "contact", label: "06 EMAIL" },
];

export default function DraftingRulerScrollbar() {
  const [percent, setPercent] = useState(0);
  const [activeId, setActiveId] = useState("hero");
  const [positions, setPositions] = useState<Record<string, number>>({});

  useEffect(() => {
    const computePositions = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const nextPos: Record<string, number> = {};
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = Math.max(0, Math.min(maxScroll, el.offsetTop - 72));
          nextPos[sec.id] = 6 + (top / maxScroll) * 84;
        }
      }
      setPositions(nextPos);
    };

    const update = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setPercent(0);
        return;
      }
      const next = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setPercent(next);

      const probe = window.scrollY + window.innerHeight * 0.36;
      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && probe >= el.offsetTop) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    computePositions();
    update();

    const ro = new ResizeObserver(() => {
      computePositions();
      update();
    });
    ro.observe(document.body);

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const formatted = String(percent).padStart(3, "0") + "%";
  const indicatorTop = 6 + (percent / 100) * 84;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Page section ruler"
      className="fixed bottom-0 right-0 top-[72px] z-30 hidden w-[56px] select-none flex-col justify-between border-l border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-sm lg:flex"
    >
      {/* Tick ruler track */}
      <div className="relative flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-y-4 right-0 flex w-[18px] flex-col justify-between"
        >
          {TICKS.map((tick) => {
            const isMajor = tick % 10 === 0;
            const isMid = tick % 5 === 0 && !isMajor;
            return (
              <div key={tick} className="relative flex items-center justify-end">
                {isMajor && (
                  <span className="mr-1.5 font-mono text-[8.5px] tabular-nums text-[var(--subtle)]">
                    {tick === 40 ? "100" : Math.round((tick / 40) * 100)}
                  </span>
                )}
                <span
                  className={
                    isMajor
                      ? "h-px w-[11px] bg-[var(--rule-strong)]"
                      : isMid
                        ? "h-px w-[7px] bg-[var(--rule)]"
                        : "h-px w-[4px] bg-[var(--rule)] opacity-55"
                  }
                />
              </div>
            );
          })}
        </div>

        {/* Dynamic clickable section waypoints */}
        {SECTIONS.map((sec) => {
          const top = positions[sec.id];
          if (top === undefined) return null;
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              title={`Jump to ${sec.label}`}
              aria-label={`Jump to ${sec.label}`}
              style={{ top: `${top}%` }}
              className={`absolute left-[11px] -translate-y-1/2 origin-left rotate-90 cursor-pointer whitespace-nowrap font-mono text-[8.5px] tracking-[0.14em] transition-colors duration-200 ${
                isActive
                  ? "font-semibold text-[var(--ink)]"
                  : "text-[var(--subtle)] hover:text-[var(--ink)]"
              }`}
            >
              {isActive ? `▸ ${sec.label}` : sec.label}
            </button>
          );
        })}

        {/* Live thumb + percentage indicator */}
        <div
          aria-hidden="true"
          style={{ top: `${indicatorTop}%` }}
          className="pointer-events-none absolute left-0 right-0 z-10 -translate-y-1/2 transition-[top] duration-100 ease-out"
        >
          <div className="flex items-center justify-end gap-1 pr-0.5">
            <span className="border border-[var(--rule-strong)] bg-[var(--bg)] px-1 py-0.5 font-mono text-[8.5px] font-medium tabular-nums text-[var(--ink)] shadow-sm">
              {formatted}
            </span>
            <span className="h-[2px] w-[10px] bg-[var(--ink)]" />
          </div>
        </div>
      </div>

      {/* Bottom calibration marker */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        title="Back to top"
        className="flex h-10 cursor-pointer items-center justify-center border-t border-[var(--rule)] font-mono text-[10px] text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
      >
        ↑
      </button>
    </aside>
  );
}
