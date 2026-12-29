"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { notifyLenisScroll, setLenisInstance } from "@/lib/lenisBridge";

/**
 * Silky inertia scrolling via Lenis native autoRaf synced with
 * the custom drafting scrollbar bridge.
 * Skipped completely when prefers-reduced-motion is enabled.
 */
export default function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    setLenisInstance(lenis);

    lenis.on("scroll", (e: Lenis) => {
      notifyLenisScroll(e.scroll, e.limit);
    });

    return () => {
      setLenisInstance(null);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
