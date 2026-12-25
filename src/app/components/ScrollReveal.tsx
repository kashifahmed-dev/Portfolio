"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, onScroll, stagger } from "animejs";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export function RevealLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.style.transform = "scaleX(1)";
      el.style.opacity = "1";
      return;
    }
    const anim = animate(el, {
      scaleX: [0, 1],
      opacity: [0.15, 1],
      duration: 900,
      ease: "outExpo",
      autoplay: onScroll({ target: el, enter: "bottom-=40 top" }),
    });
    return () => {
      anim.revert();
    };
  }, [reduced]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("h-px w-full origin-left bg-[var(--rule-strong)]", className)}
    />
  );
}

export function MaskReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const trigger = triggerRef.current;
    const inner = innerRef.current;
    if (!trigger || !inner) return;
    if (reduced) {
      inner.style.transform = "none";
      inner.style.opacity = "1";
      return;
    }
    const anim = animate(inner, {
      translateY: ["100%", "0%"],
      opacity: [0.001, 1],
      duration: 820,
      delay: Math.round(delay * 1000),
      ease: "outExpo",
      autoplay: onScroll({ target: trigger, enter: "bottom-=40 top" }),
    });
    return () => {
      anim.revert();
    };
  }, [delay, reduced]);

  return (
    <div ref={triggerRef} className={cn("overflow-hidden pb-1", className)}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}

export function ScrollFade({
  children,
  delay = 0,
  y = 26,
  x = 0,
  duration = 760,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.style.transform = "none";
      el.style.opacity = "1";
      return;
    }
    const anim = animate(el, {
      opacity: [0, 1],
      translateY: [y, 0],
      translateX: [x, 0],
      duration,
      delay: Math.round(delay * 1000),
      ease: "outExpo",
      autoplay: onScroll({ target: el, enter: "bottom-=45 top" }),
    });
    return () => {
      anim.revert();
    };
  }, [delay, y, x, duration, reduced]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

export function AnimeStaggerGrid({
  children,
  className,
  staggerMs = 70,
  y = 24,
  rekey,
}: {
  children: ReactNode;
  className?: string;
  staggerMs?: number;
  y?: number;
  rekey?: string | number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-anime-item]"));
    if (items.length === 0) return;

    if (reduced) {
      items.forEach((item) => {
        item.style.opacity = "1";
        item.style.transform = "none";
      });
      return;
    }

    const isAlreadyVisible =
      el.getBoundingClientRect().top < window.innerHeight * 0.96;

    const anim = animate(items, {
      opacity: [0, 1],
      translateY: [y, 0],
      scale: [0.98, 1],
      duration: 720,
      delay: stagger(staggerMs),
      ease: "outExpo",
      autoplay: isAlreadyVisible
        ? true
        : onScroll({ target: el, enter: "bottom-=40 top" }),
    });

    return () => {
      anim.revert();
    };
  }, [staggerMs, y, rekey, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
