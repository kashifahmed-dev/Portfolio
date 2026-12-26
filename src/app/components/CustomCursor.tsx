"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type CursorMode = "default" | "interactive" | "scrollbar" | "text";

function resolveTarget(el: Element | null): { mode: CursorMode; label: string } {
  if (!el) return { mode: "default", label: "" };

  const labeled = el.closest<HTMLElement>("[data-cursor]");
  const explicitLabel = labeled?.dataset.cursor?.trim().toUpperCase() ?? "";

  if (el.closest('input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]')) {
    return { mode: "text", label: "" };
  }

  if (el.closest('[role="scrollbar"]')) {
    return { mode: "scrollbar", label: explicitLabel || "DRAG" };
  }

  const interactive = el.closest<HTMLElement>(
    'a[href], button, [role="button"], [role="tab"], summary, select'
  );
  if (interactive) {
    if (explicitLabel) return { mode: "interactive", label: explicitLabel };
    if (interactive.tagName === "A" && (interactive as HTMLAnchorElement).target === "_blank") {
      return { mode: "interactive", label: "OPEN ↗" };
    }
    return { mode: "interactive", label: "" };
  }

  if (explicitLabel) {
    return { mode: "interactive", label: explicitLabel };
  }

  return { mode: "default", label: "" };
}

/**
 * Monochrome Precision Instrument custom cursor.
 * - Fine-pointer desktop devices only (auto-disabled on touch & reduced motion)
 * - Dual-layer GPU transform: instant crosshair dot + spring-lerped drafting ring
 * - mix-blend-difference ensures crisp contrast across both dark and light themes
 * - Yields to native cursor whenever a top-layer modal <dialog open> is active
 */
export default function CustomCursor() {
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    const finePointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!finePointerQuery.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return;

    let enabled = true;
    let visible = false;
    let pressed = false;
    let inDialog = false;
    let mode: CursorMode = "default";
    let label = "";

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const root = document.documentElement;
    root.classList.add("ka-custom-cursor");

    const syncVisualState = () => {
      const show = enabled && visible && !inDialog;
      dot.style.opacity = show ? "1" : "0";
      ring.style.opacity = show ? "1" : "0";
      labelEl.style.opacity = show && label ? "1" : "0";
      labelEl.textContent = label;

      ring.dataset.mode = mode;
      ring.dataset.pressed = pressed ? "true" : "false";
      dot.dataset.mode = mode;
      dot.dataset.pressed = pressed ? "true" : "false";
    };

    const tick = () => {
      const lerp = mode === "scrollbar" ? 0.34 : 0.18;
      ringX += (targetX - ringX) * lerp;
      ringY += (targetY - ringY) * lerp;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      labelEl.style.transform = `translate3d(${ringX}px, ${ringY + 34}px, 0) translate(-50%, -50%)`;

      const settled =
        Math.abs(targetX - ringX) < 0.08 && Math.abs(targetY - ringY) < 0.08;
      if (!settled && visible && enabled && !inDialog) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId && visible && enabled && !inDialog) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateModeFromPoint = (x: number, y: number, fallbackTarget?: EventTarget | null) => {
      const openDialog = Boolean(document.querySelector("dialog[open]"));
      if (openDialog !== inDialog) {
        inDialog = openDialog;
        root.classList.toggle("ka-cursor-yield", inDialog);
      }
      if (inDialog) {
        syncVisualState();
        return;
      }

      const rawEl =
        fallbackTarget instanceof Element
          ? fallbackTarget
          : document.elementFromPoint(x, y);
      const next = resolveTarget(rawEl);
      if (next.mode !== mode || next.label !== label) {
        mode = next.mode;
        label = next.label;
      }
      syncVisualState();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!visible) {
        visible = true;
        ringX = e.clientX;
        ringY = e.clientY;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      updateModeFromPoint(e.clientX, e.clientY, e.target);
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pressed = true;
      updateModeFromPoint(e.clientX, e.clientY, e.target);
      wake();
    };

    const onPointerUp = () => {
      pressed = false;
      syncVisualState();
    };

    const onPointerLeave = () => {
      visible = false;
      pressed = false;
      syncVisualState();
    };

    const onScroll = () => {
      if (!visible) return;
      updateModeFromPoint(targetX, targetY);
      wake();
    };

    const onMediaChange = (e: MediaQueryListEvent) => {
      enabled = e.matches;
      root.classList.toggle("ka-custom-cursor", enabled);
      syncVisualState();
    };

    const dialogObserver = new MutationObserver(() => {
      const nextInDialog = Boolean(document.querySelector("dialog[open]"));
      if (nextInDialog !== inDialog) {
        inDialog = nextInDialog;
        root.classList.toggle("ka-cursor-yield", inDialog);
        syncVisualState();
      }
    });
    dialogObserver.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    finePointerQuery.addEventListener("change", onMediaChange);

    syncVisualState();

    return () => {
      cancelAnimationFrame(rafId);
      dialogObserver.disconnect();
      root.classList.remove("ka-custom-cursor", "ka-cursor-yield");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      finePointerQuery.removeEventListener("change", onMediaChange);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div aria-hidden="true" className="ka-cursor-layer pointer-events-none fixed inset-0 z-[9999] hidden">
      {/* Spring-lerped drafting ring */}
      <div ref={ringRef} data-mode="default" data-pressed="false" className="ka-cursor-ring">
        <span className="ka-cursor-tick ka-cursor-tick-t" />
        <span className="ka-cursor-tick ka-cursor-tick-r" />
        <span className="ka-cursor-tick ka-cursor-tick-b" />
        <span className="ka-cursor-tick ka-cursor-tick-l" />
      </div>

      {/* Instant center precision dot / I-beam */}
      <div ref={dotRef} data-mode="default" data-pressed="false" className="ka-cursor-dot" />

      {/* Minimal context micro-label (DRAG / JUMP / OPEN ↗) */}
      <span ref={labelRef} className="ka-cursor-label" />
    </div>
  );
}
