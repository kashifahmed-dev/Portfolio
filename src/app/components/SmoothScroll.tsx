"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { notifyLenisScroll, setLenisInstance } from "@/lib/lenisBridge";

gsap.registerPlugin(ScrollTrigger);

/**
 * Silky inertia scrolling via Lenis synced with GSAP ScrollTrigger
 * and the custom drafting scrollbar bridge.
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
      lerp: 0.085,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    setLenisInstance(lenis);

    lenis.on("scroll", (e: Lenis) => {
      ScrollTrigger.update();
      notifyLenisScroll(e.scroll, e.limit);
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
