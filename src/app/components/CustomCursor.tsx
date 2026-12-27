"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type CursorMode = "default" | "interactive" | "scrollbar" | "text";

function resolveTarget(el: Element | null): { mode: CursorMode; label: string } {
  if (!el) return { mode: "default", label: "" };

  const labeled = el.closest<HTMLElement>("[data-cursor]");
  const explicitLabel = labeled?.dataset.cursor?.trim().toUpperCase() ?? "";

  if (
    el.closest(
      'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]'
    )
  ) {
    return { mode: "text", label: "" };
  }

  if (el.closest('[role="scrollbar"]')) {
    return { mode: "scrollbar", label: explicitLabel || "DRAG ↕" };
  }

  const interactive = el.closest<HTMLElement>(
    'a[href], button, [role="button"], [role="tab"], summary, select'
  );
  if (interactive) {
    if (explicitLabel) return { mode: "interactive", label: explicitLabel };
    if (
      interactive.tagName === "A" &&
      (interactive as HTMLAnchorElement).target === "_blank"
    ) {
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
 * Smooth, techy Monochrome HUD Precision Cursor.
 * - Frame-rate independent exponential damping (60/120/240Hz silky feel)
 * - Subtle velocity-reactive elongation when gliding rapidly
 * - Segmented 4-corner bracket reticle + rotating calibration ring on hover
 * - Instant center crosshair dot + live micro X/Y telemetry (morphs to action tags)
 * - Expanding monochrome ping ring on click
 * - Fine-pointer devices only; yields automatically inside open modal <dialog>
 */
export default function CustomCursor() {
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const pingRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    const finePointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!finePointerQuery.matches) return;

    const dot = dotRef.current;
    const frame = frameRef.current;
    const ping = pingRef.current;
    const labelEl = labelRef.current;
    if (!dot || !frame || !ping || !labelEl) return;

    let enabled = true;
    let visible = false;
    let pressed = false;
    let inDialog = false;
    let mode: CursorMode = "default";
    let label = "";

    let targetX = -120;
    let targetY = -120;
    let posX = -120;
    let posY = -120;
    let labelX = -120;
    let labelY = -120;
    let lastTime = 0;
    let rafId = 0;

    const root = document.documentElement;
    root.classList.add("ka-custom-cursor");

    const syncVisualState = () => {
      const show = enabled && visible && !inDialog;
      dot.style.opacity = show ? "1" : "0";
      frame.style.opacity = show ? "1" : "0";
      labelEl.style.opacity = show && (label || mode === "default") ? "1" : "0";

      frame.dataset.mode = mode;
      frame.dataset.pressed = pressed ? "true" : "false";
      dot.dataset.mode = mode;
      dot.dataset.pressed = pressed ? "true" : "false";
      labelEl.dataset.mode = mode;

      if (label) {
        labelEl.textContent = label;
      } else if (mode === "default") {
        const cx = Math.max(0, Math.round(targetX));
        const cy = Math.max(0, Math.round(targetY));
        labelEl.textContent = `${String(cx).padStart(3, "0")}·${String(cy).padStart(3, "0")}`;
      } else {
        labelEl.textContent = "";
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate independent exponential smoothing
      const frameRate = mode === "scrollbar" ? 26 : 16;
      const labelRate = 12;
      const alpha = 1 - Math.exp(-frameRate * dt);
      const labelAlpha = 1 - Math.exp(-labelRate * dt);

      const dx = targetX - posX;
      const dy = targetY - posY;
      posX += dx * alpha;
      posY += dy * alpha;

      labelX += (targetX - labelX) * labelAlpha;
      labelY += (targetY - labelY) * labelAlpha;

      // Subtle velocity stretch only in default free-roam mode
      const dist = Math.hypot(dx, dy);
      let stretchTransform = "";
      if (mode === "default" && !pressed && dist > 1.2) {
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        const stretch = Math.min(0.24, dist * 0.0045);
        stretchTransform = ` rotate(${angle.toFixed(1)}deg) scaleX(${(1 + stretch).toFixed(3)}) scaleY(${(1 - stretch * 0.45).toFixed(3)}) rotate(${(-angle).toFixed(1)}deg)`;
      }

      dot.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      frame.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) translate(-50%, -50%)${stretchTransform}`;

      const tagOffsetY = mode === "interactive" ? 36 : mode === "scrollbar" ? 30 : 28;
      const tagOffsetX = mode === "default" ? 28 : 0;
      labelEl.style.transform = `translate3d(${(labelX + tagOffsetX).toFixed(2)}px, ${(labelY + tagOffsetY).toFixed(2)}px, 0) translate(-50%, -50%)`;

      const settled =
        dist < 0.08 &&
        Math.hypot(targetX - labelX, targetY - labelY) < 0.1;
      if (!settled && visible && enabled && !inDialog) {
        rafId = requestAnimationFrame(tick);
      } else {
        // Snap cleanly to crisp symmetry once settled
        frame.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0) translate(-50%, -50%)`;
        lastTime = 0;
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId && visible && enabled && !inDialog) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const firePing = (x: number, y: number) => {
      ping.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ping.classList.remove("ka-cursor-ping-active");
      // Force reflow so rapid clicks restart ping cleanly
      void ping.offsetWidth;
      ping.classList.add("ka-cursor-ping-active");
    };

    const updateModeFromPoint = (
      x: number,
      y: number,
      fallbackTarget?: EventTarget | null
    ) => {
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
      mode = next.mode;
      label = next.label;
      syncVisualState();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!visible) {
        visible = true;
        posX = e.clientX;
        posY = e.clientY;
        labelX = e.clientX;
        labelY = e.clientY;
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
      if (enabled && visible && !inDialog) {
        firePing(e.clientX, e.clientY);
      }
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
    <div
      aria-hidden="true"
      className="ka-cursor-layer pointer-events-none fixed inset-0 z-[9999] hidden"
    >
      {/* Click expansion ping */}
      <div ref={pingRef} className="ka-cursor-ping" />

      {/* Outer smooth HUD bracket reticle + rotating calibration ring */}
      <div
        ref={frameRef}
        data-mode="default"
        data-pressed="false"
        className="ka-cursor-ring"
      >
        <span className="ka-cursor-orbit" />
        <span className="ka-cursor-corner ka-corner-tl" />
        <span className="ka-cursor-corner ka-corner-tr" />
        <span className="ka-cursor-corner ka-corner-bl" />
        <span className="ka-cursor-corner ka-corner-br" />
      </div>

      {/* Instant center precision crosshair dot / I-beam */}
      <div
        ref={dotRef}
        data-mode="default"
        data-pressed="false"
        className="ka-cursor-dot"
      />

      {/* Micro telemetry coordinate / action label */}
      <span ref={labelRef} data-mode="default" className="ka-cursor-label" />
    </div>
  );
}
