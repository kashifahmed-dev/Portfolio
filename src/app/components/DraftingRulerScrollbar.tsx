"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import {
  getLenisInstance,
  scrollByY,
  scrollToSectionEl,
  scrollToY,
  subscribeLenisScroll,
} from "@/lib/lenisBridge";

const TICKS = Array.from({ length: 41 }, (_, i) => i);

const SECTION_LABELS: Record<string, string> = {
  hero: "HOME",
  projects: "PROJECTS",
  systems: "SYSTEMS",
  stack: "STACK",
  nexus: "NEXUS",
  decisions: "NOTES",
  about: "ABOUT",
  contact: "CONTACT",
};

interface PageSection {
  id: string;
  label: string;
  top: number;
  ratio: number;
}

function formatSectionLabel(id: string, el: HTMLElement): string {
  const custom = el.dataset.sectionLabel;
  if (custom && custom.trim()) return custom.trim().toUpperCase();
  if (SECTION_LABELS[id]) return SECTION_LABELS[id];
  return id.replace(/[-_]+/g, " ").toUpperCase();
}

function readScrollMetrics(overrideY?: number, overrideLimit?: number) {
  const scrollingEl = document.scrollingElement ?? document.documentElement;
  const maxScroll =
    overrideLimit !== undefined && Number.isFinite(overrideLimit)
      ? Math.max(0, overrideLimit)
      : Math.max(0, scrollingEl.scrollHeight - window.innerHeight);
  const y =
    overrideY !== undefined && Number.isFinite(overrideY)
      ? Math.max(0, Math.min(maxScroll, overrideY))
      : Math.max(0, window.scrollY ?? scrollingEl.scrollTop ?? 0);
  const progress = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, y / maxScroll));
  return { y, maxScroll, progress };
}

export default function DraftingRulerScrollbar() {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const percentTextRef = useRef<HTMLSpanElement | null>(null);
  const isDraggingRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const activeIndexRef = useRef(0);
  const lastPercentRef = useRef(-1);
  const lastDirRef = useRef<"down" | "up">("down");

  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isIndexHovering, setIsIndexHovering] = useState(false);
  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [sections, setSections] = useState<PageSection[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [bannerState, setBannerState] = useState<{
    id: string;
    label: string;
    key: number;
    visible: boolean;
    dir: "down" | "up";
  } | null>(null);

  const prevActiveIdRef = useRef<string | null>(null);
  const bannerKeyRef = useRef(0);
  const sectionsRef = useRef<PageSection[]>([]);
  const sectionsSigRef = useRef("");

  const applyVisualThumb = useCallback((nextProgress: number) => {
    const clamped = Math.min(1, Math.max(0, nextProgress));
    const pct = Math.round(clamped * 100);
    if (thumbRef.current) {
      thumbRef.current.style.top = `calc(24px + ${clamped} * (100% - 48px))`;
    }
    if (percentTextRef.current) {
      percentTextRef.current.textContent = String(pct).padStart(3, "0") + "%";
    }
    if (trackRef.current) {
      trackRef.current.setAttribute("aria-valuenow", String(pct));
    }
    return pct;
  }, []);

  const triggerBanner = useCallback(
    (section: PageSection | undefined, idx: number) => {
      if (!section) return;
      if (idx === 0) {
        prevActiveIdRef.current = section.id;
        setBannerState((prev) => (prev ? { ...prev, visible: false } : null));
        return;
      }
      if (prevActiveIdRef.current !== section.id) {
        prevActiveIdRef.current = section.id;
        bannerKeyRef.current += 1;
        const nextKey = bannerKeyRef.current;
        setBannerState({
          id: section.id,
          label: section.label,
          key: nextKey,
          visible: true,
          dir: lastDirRef.current,
        });
      }
    },
    []
  );

  const measureSections = useCallback(() => {
    const main = document.querySelector("main") ?? document.body;
    const nodes = Array.from(main.querySelectorAll<HTMLElement>("section[id]"));
    const scrollingEl = document.scrollingElement ?? document.documentElement;
    const maxScroll = Math.max(1, scrollingEl.scrollHeight - window.innerHeight);

    const measured: PageSection[] = nodes
      .filter((el) => el.id && el.offsetHeight > 0)
      .map((el) => {
        const rect = el.getBoundingClientRect();
        const top = Math.max(0, rect.top + window.scrollY);
        const ratio = Math.min(1, Math.max(0, top / maxScroll));
        return {
          id: el.id,
          label: formatSectionLabel(el.id, el),
          top,
          ratio,
        };
      });

    sectionsRef.current = measured;
    const sig = measured
      .map((sec) => `${sec.id}:${Math.round(sec.top)}:${sec.ratio.toFixed(3)}`)
      .join("|");
    if (sig !== sectionsSigRef.current) {
      sectionsSigRef.current = sig;
      setSections(measured);
    }
    return measured;
  }, []);

  const syncFromScroll = useCallback(
    (knownSections?: PageSection[], overrideY?: number, overrideLimit?: number) => {
      const { y, maxScroll, progress: nextProgress } = readScrollMetrics(
        overrideY,
        overrideLimit
      );

      if (Math.abs(y - lastScrollYRef.current) > 1) {
        const nextDir = y > lastScrollYRef.current ? "down" : "up";
        lastScrollYRef.current = y;
        if (nextDir !== lastDirRef.current) {
          lastDirRef.current = nextDir;
        }
        setIsScrolling(true);
        if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current);
        scrollIdleTimerRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 1400);
      }

      // Update thumb DOM immediately at 60/120fps without waiting on React reconciliation
      const pct = applyVisualThumb(nextProgress);
      if (pct !== lastPercentRef.current) {
        lastPercentRef.current = pct;
        setProgress(nextProgress);
      }

      const list = knownSections ?? sectionsRef.current;
      if (list.length === 0) return;

      const triggerY = y + window.innerHeight * 0.32;
      let nextIdx = 0;
      for (let i = 0; i < list.length; i++) {
        if (triggerY >= list[i].top) {
          nextIdx = i;
        }
      }
      if (maxScroll > 0 && y >= maxScroll - 24) {
        nextIdx = list.length - 1;
      }

      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        setActiveIndex(nextIdx);
        triggerBanner(list[nextIdx], nextIdx);
      }
    },
    [applyVisualThumb, triggerBanner]
  );

  // Measure sections + listen to resize, DOM changes, native scroll, AND Lenis scroll
  useEffect(() => {
    let rafId = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const updated = measureSections();
        syncFromScroll(updated);
      });
    };

    const initialList = measureSections();
    syncFromScroll(initialList);

    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(document.documentElement);
    ro.observe(document.body);

    const mo = new MutationObserver(scheduleMeasure);
    const main = document.querySelector("main") ?? document.body;
    mo.observe(main, { childList: true, subtree: false });

    const onNativeScroll = () => syncFromScroll();
    const unsubLenis = subscribeLenisScroll((scrollY, limit) => {
      syncFromScroll(undefined, scrollY, limit);
    });

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    document.addEventListener("scroll", onNativeScroll, { passive: true, capture: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current);
      ro.disconnect();
      mo.disconnect();
      unsubLenis();
      window.removeEventListener("scroll", onNativeScroll);
      document.removeEventListener("scroll", onNativeScroll, { capture: true });
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
    };
  }, [measureSections, syncFromScroll]);

  const scrollToClientY = useCallback(
    (clientY: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (rect.height <= 0) return;

      const pad = 24;
      const usableHeight = Math.max(1, rect.height - pad * 2);
      const ratio = Math.min(
        1,
        Math.max(0, (clientY - (rect.top + pad)) / usableHeight)
      );

      const { maxScroll } = readScrollMetrics();
      const targetY = ratio * maxScroll;

      applyVisualThumb(ratio);
      setProgress(ratio);
      lastPercentRef.current = Math.round(ratio * 100);
      scrollToY(targetY, true);
      syncFromScroll(undefined, targetY, maxScroll);
    },
    [applyVisualThumb, syncFromScroll]
  );

  // Window-level drag listeners as rock-solid fallback even if pointer leaves scrollbar or capture drops
  useEffect(() => {
    const onWinMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      e.preventDefault();
      scrollToClientY(e.clientY);
    };
    const onWinUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
    };
    window.addEventListener("pointermove", onWinMove, { passive: false });
    window.addEventListener("pointerup", onWinUp);
    window.addEventListener("pointercancel", onWinUp);
    window.addEventListener("blur", onWinUp);
    return () => {
      window.removeEventListener("pointermove", onWinMove);
      window.removeEventListener("pointerup", onWinUp);
      window.removeEventListener("pointercancel", onWinUp);
      window.removeEventListener("blur", onWinUp);
    };
  }, [scrollToClientY]);

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Fallback window listeners handle drag when pointer capture isn't allowed
      }
      isDraggingRef.current = true;
      setIsDragging(true);
      scrollToClientY(e.clientY);
    },
    [scrollToClientY]
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      e.preventDefault();
      scrollToClientY(e.clientY);
    },
    [scrollToClientY]
  );

  const endDrag = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Safe ignore
    }
  }, []);

  const handleWheel = useCallback((e: ReactWheelEvent<HTMLElement>) => {
    // When Lenis isn't active or when scrolling directly on the fixed ruler track,
    // explicitly forward wheel delta so mouse-wheel scrolling always responds cleanly.
    if (getLenisInstance()) return;
    if (Math.abs(e.deltaY) > 0) {
      e.preventDefault();
      scrollByY(e.deltaY, true);
    }
  }, []);

  const handleKeyDown = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
    const { maxScroll } = readScrollMetrics();
    const step = window.innerHeight * 0.15;
    const pageStep = window.innerHeight * 0.85;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      scrollByY(step);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      scrollByY(-step);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      scrollByY(pageStep);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      scrollByY(-pageStep);
    } else if (e.key === "Home") {
      e.preventDefault();
      scrollToY(0);
    } else if (e.key === "End") {
      e.preventDefault();
      scrollToY(maxScroll);
    }
  }, []);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    scrollToSectionEl(el, -72);
  }, []);

  const percent = Math.round(progress * 100);
  const formatted = String(percent).padStart(3, "0") + "%";

  const passedSections = sections.slice(0, activeIndex);
  const upcomingSections = sections.slice(activeIndex + 1);
  const bannerVisible = Boolean(bannerState?.visible);
  const indexVisible = isScrolling || isDragging || isHovering || isIndexHovering;

  return (
    <>
      <div
        aria-label="Page sections"
        onMouseEnter={() => setIsIndexHovering(true)}
        onMouseLeave={() => setIsIndexHovering(false)}
        className={`pointer-events-none fixed bottom-5 right-[64px] top-[76px] z-30 hidden select-none flex-col items-end justify-between transition-opacity duration-300 2xl:flex ${
          indexVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex flex-col items-end gap-1.5">
          {passedSections.length > 0 && (
            <div className="flex flex-col items-end gap-0.5">
              {passedSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  data-cursor="JUMP"
                  onClick={() => jumpToSection(sec.id)}
                  className={`${indexVisible ? "pointer-events-auto" : "pointer-events-none"} cursor-pointer bg-[var(--bg)]/80 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--muted)] backdrop-blur-sm transition-colors hover:text-[var(--ink)]`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          )}

          <div
            data-section-banner="true"
            aria-live="polite"
            className={`mt-1 flex items-center justify-end overflow-visible transition-opacity duration-300 ${
              bannerVisible && bannerState ? "opacity-100" : "opacity-0"
            }`}
          >
            {bannerState && (
              <div
                key={bannerState.key}
                className="flex items-center overflow-visible bg-[var(--bg)]/85 px-2 py-0.5 backdrop-blur-sm"
              >
                {(() => {
                  const chars = bannerState.label.split("");
                  const animClass = reduced
                    ? ""
                    : bannerState.dir === "up"
                      ? "animate-rail-arc-up"
                      : "animate-rail-arc-down";
                  return chars.map((char, idx) => {
                    const isSpace = char === " ";
                    const arcX = (chars.length - 1 - idx) * 13 + 8;
                    const arcY = 92 + idx * 10;
                    return (
                      <span
                        key={`${bannerState.key}-${idx}`}
                        style={
                          reduced
                            ? undefined
                            : ({
                                animationDelay: `${idx * 28}ms`,
                                "--arc-x": `${arcX}px`,
                                "--arc-y": `${arcY}px`,
                              } as React.CSSProperties)
                        }
                        className={`inline-block origin-center font-sans text-[19px] font-bold tracking-[0.06em] text-[var(--ink)] will-change-transform ${animClass} ${
                          isSpace ? "w-[0.36em]" : ""
                        }`}
                      >
                        {isSpace ? "\u00A0" : char}
                      </span>
                    );
                  });
                })()}
              </div>
            )}
          </div>
        </div>

        {upcomingSections.length > 0 && (
          <div className="flex flex-col items-end gap-2">
            {upcomingSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                data-cursor="JUMP"
                onClick={() => jumpToSection(sec.id)}
                style={{ writingMode: "vertical-rl" }}
                className={`${indexVisible ? "pointer-events-auto" : "pointer-events-none"} rotate-180 cursor-pointer bg-[var(--bg)]/80 px-0.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[var(--subtle)] backdrop-blur-sm transition-colors hover:text-[var(--ink)]`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <aside
        onWheel={handleWheel}
        className="fixed bottom-0 right-0 top-[72px] z-40 hidden w-[56px] select-none flex-col border-l border-[var(--rule)] bg-[var(--bg)] lg:flex"
      >
        <div
          ref={trackRef}
          role="scrollbar"
          data-cursor="DRAG"
          aria-controls="main-content"
          aria-label="Page scroll position"
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={() => setIsHovering(true)}
          onPointerLeave={() => setIsHovering(false)}
          onKeyDown={handleKeyDown}
          className={`relative flex-1 touch-none overflow-hidden outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)] ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div className="pointer-events-none absolute inset-y-6 right-0 flex w-[18px] flex-col justify-between">
            {TICKS.map((tick) => {
              const isMajor = tick % 10 === 0;
              const isMid = tick % 5 === 0 && !isMajor;
              const tickPct = (tick / 40) * 100;
              const nearThumb = Math.abs(percent - tickPct) < 6;
              return (
                <div key={tick} className="relative flex items-center justify-end">
                  {isMajor && (
                    <span
                      className={`mr-1.5 hidden font-mono text-[8.5px] tabular-nums text-[var(--subtle)] transition-opacity duration-150 lg:inline ${
                        nearThumb ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      {tick === 40 ? "100" : Math.round(tickPct)}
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

          {sections.map((sec, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={sec.id}
                style={{ top: `calc(24px + ${sec.ratio} * (100% - 48px))` }}
                className="pointer-events-none absolute left-1.5 right-0 -translate-y-1/2"
              >
                <span
                  className={`block h-px transition-all duration-200 ${
                    isActive
                      ? "w-[10px] bg-[var(--ink)] opacity-90"
                      : "w-[5px] bg-[var(--muted)] opacity-45"
                  }`}
                />
              </div>
            );
          })}

          <div
            ref={thumbRef}
            style={{ top: `calc(24px + ${progress} * (100% - 48px))` }}
            className="pointer-events-none absolute left-0 right-0 z-10 -translate-y-1/2 will-change-[top]"
          >
            <div className="flex items-center justify-end gap-1 pr-0.5 lg:gap-1 lg:pr-1">
              <span
                ref={percentTextRef}
                className={`hidden border border-[var(--rule-strong)] bg-[var(--bg)] px-1 py-0.5 font-mono text-[8.5px] font-medium tabular-nums shadow-sm transition-colors lg:inline ${
                  isDragging || isHovering
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink)]/90"
                }`}
              >
                {formatted}
              </span>
              <span
                className={`block bg-[var(--ink)] transition-all duration-150 ${
                  isDragging
                    ? "h-[3px] w-[20px] shadow-[0_0_8px_var(--beam)]"
                    : isHovering
                      ? "h-[2.5px] w-[18px]"
                      : "h-[2px] w-[14px]"
                }`}
              />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
