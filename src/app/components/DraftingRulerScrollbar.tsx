"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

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

export default function DraftingRulerScrollbar() {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const lastScrollYRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [sections, setSections] = useState<PageSection[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollDir, setScrollDir] = useState<"down" | "up">("down");

  const [bannerSection, setBannerSection] = useState<{
    id: string;
    label: string;
    key: number;
  } | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);
  const prevActiveIdRef = useRef<string | null>(null);
  const bannerKeyRef = useRef(0);
  const sectionsRef = useRef<PageSection[]>([]);
  const sectionsSigRef = useRef("");

  const measureSections = useCallback(() => {
    const main = document.querySelector("main") ?? document.body;
    const nodes = Array.from(main.querySelectorAll<HTMLElement>("section[id]"));
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);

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
    (knownSections?: PageSection[]) => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;

      if (Math.abs(y - lastScrollYRef.current) > 1) {
        setScrollDir(y > lastScrollYRef.current ? "down" : "up");
        lastScrollYRef.current = y;
      }

      const nextProgress =
        maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, y / maxScroll));
      setProgress(nextProgress);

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

      setActiveIndex(nextIdx);
    },
    []
  );

  useEffect(() => {
    const list = measureSections();
    syncFromScroll(list);

    const handleResize = () => {
      const updated = measureSections();
      syncFromScroll(updated);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(document.documentElement);

    const mo = new MutationObserver(handleResize);
    const main = document.querySelector("main") ?? document.body;
    mo.observe(main, { childList: true, subtree: false });

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [measureSections, syncFromScroll]);

  useEffect(() => {
    const onScroll = () => syncFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [syncFromScroll]);

  useEffect(() => {
    const active = sections[activeIndex];
    if (!active) return;

    if (activeIndex === 0) {
      prevActiveIdRef.current = active.id;
      setBannerVisible(false);
      return;
    }

    if (prevActiveIdRef.current !== active.id) {
      prevActiveIdRef.current = active.id;
      bannerKeyRef.current += 1;
      setBannerSection({
        id: active.id,
        label: active.label,
        key: bannerKeyRef.current,
      });
      setBannerVisible(false);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setBannerVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else {
      setBannerVisible(true);
    }
  }, [activeIndex, sections]);

  const scrollToClientY = useCallback((clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.height <= 0) return;

    const pad = 16;
    const usableHeight = Math.max(1, rect.height - pad * 2);
    const ratio = Math.min(
      1,
      Math.max(0, (clientY - (rect.top + pad)) / usableHeight)
    );

    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const targetY = ratio * maxScroll;

    setProgress(ratio);
    window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
  }, []);

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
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
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleKeyDown = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const step = window.innerHeight * 0.15;
    const pageStep = window.innerHeight * 0.85;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      window.scrollBy({ top: step, behavior: "smooth" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      window.scrollBy({ top: -step, behavior: "smooth" });
    } else if (e.key === "PageDown") {
      e.preventDefault();
      window.scrollBy({ top: pageStep, behavior: "smooth" });
    } else if (e.key === "PageUp") {
      e.preventDefault();
      window.scrollBy({ top: -pageStep, behavior: "smooth" });
    } else if (e.key === "Home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (e.key === "End") {
      e.preventDefault();
      window.scrollTo({ top: maxScroll, behavior: "smooth" });
    }
  }, []);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const percent = Math.round(progress * 100);
  const formatted = String(percent).padStart(3, "0") + "%";
  const thumbTopStyle = `calc(16px + ${progress} * (100% - 32px))`;

  const passedSections = sections.slice(0, activeIndex);
  const upcomingSections = sections.slice(activeIndex + 1);

  return (
    <>
      <div
        aria-label="Page sections"
        className="pointer-events-none fixed right-[64px] top-[76px] bottom-5 z-30 hidden select-none flex-col items-end justify-between lg:flex"
      >
        <div className="flex flex-col items-end gap-1.5">
          {passedSections.length > 0 && (
            <div className="flex flex-col items-end gap-0.5">
              {passedSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => jumpToSection(sec.id)}
                  className="pointer-events-auto cursor-pointer bg-[var(--bg)]/80 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--muted)] backdrop-blur-sm transition-colors hover:text-[var(--ink)]"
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
              bannerVisible && bannerSection ? "opacity-100" : "opacity-0"
            }`}
          >
            {bannerSection && (
              <div
                key={bannerSection.key}
                className="flex items-center bg-[var(--bg)]/85 px-2 py-0.5 backdrop-blur-sm"
              >
                {bannerSection.label.split("").map((char, idx) => {
                  const isSpace = char === " ";
                  const hiddenTransform =
                    scrollDir === "up"
                      ? "translateY(14px) rotate(12deg) scale(0.92)"
                      : "translateY(-14px) rotate(-14deg) scale(0.92)";
                  return (
                    <span
                      key={`${bannerSection.key}-${idx}`}
                      style={{
                        transitionDelay: reduced ? "0ms" : `${idx * 26}ms`,
                        transform:
                          reduced || bannerVisible
                            ? "translateY(0px) rotate(0deg) scale(1)"
                            : hiddenTransform,
                        opacity: bannerVisible ? 1 : 0,
                      }}
                      className={`inline-block font-sans text-[19px] font-bold tracking-[0.06em] text-[var(--ink)] transition-all duration-300 ease-out will-change-transform ${
                        isSpace ? "w-[0.36em]" : ""
                      }`}
                    >
                      {isSpace ? "\u00A0" : char}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {upcomingSections.length > 0 && (
          <div className="flex flex-col items-end gap-0.5">
            {upcomingSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className="pointer-events-auto cursor-pointer bg-[var(--bg)]/80 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.16em] text-[var(--subtle)] backdrop-blur-sm transition-colors hover:text-[var(--ink)]"
              >
                {sec.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <aside className="fixed right-0 top-[68px] bottom-0 z-40 flex w-[28px] select-none flex-col border-l border-[var(--rule)] bg-[var(--bg)]/90 backdrop-blur-sm lg:w-[56px] lg:bg-[var(--bg)]">
        <div
          ref={trackRef}
          role="scrollbar"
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
          <div className="pointer-events-none absolute inset-y-4 right-0 flex w-[18px] flex-col justify-between">
            {TICKS.map((tick) => {
              const isMajor = tick % 10 === 0;
              const isMid = tick % 5 === 0 && !isMajor;
              return (
                <div key={tick} className="relative flex items-center justify-end">
                  {isMajor && (
                    <span className="mr-1.5 hidden font-mono text-[9px] tabular-nums text-[var(--subtle)] lg:inline">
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

          {sections.map((sec, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={sec.id}
                style={{ top: `calc(16px + ${sec.ratio} * (100% - 32px))` }}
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
            style={{ top: thumbTopStyle }}
            className={`pointer-events-none absolute left-0 right-0 -translate-y-1/2 ${
              isDragging ? "" : "transition-[top] duration-75 ease-out"
            }`}
          >
            <div className="flex items-center justify-end gap-1 pr-0.5 lg:gap-1.5 lg:pr-1">
              <span
                className={`hidden bg-[var(--bg)] px-1 font-mono text-[9px] font-medium tabular-nums transition-colors lg:inline ${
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
