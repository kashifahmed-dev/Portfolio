import type Lenis from "lenis";

type ScrollListener = (scrollY: number, limit: number) => void;

let activeLenis: Lenis | null = null;
const listeners = new Set<ScrollListener>();

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function notifyLenisScroll(scrollY: number, limit: number) {
  for (const listener of listeners) {
    listener(scrollY, limit);
  }
}

export function subscribeLenisScroll(listener: ScrollListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function scrollToY(y: number, immediate = false) {
  const clamped = Math.max(0, y);
  if (activeLenis) {
    activeLenis.scrollTo(clamped, { immediate, force: true });
    if (immediate) {
      // Also mirror native scrollTop immediately for instant DOM read consistency
      window.scrollTo({ top: clamped, behavior: "instant" as ScrollBehavior });
    }
    return;
  }
  window.scrollTo({
    top: clamped,
    behavior: immediate ? ("instant" as ScrollBehavior) : "smooth",
  });
}

export function scrollByY(delta: number, immediate = false) {
  const current =
    activeLenis?.animatedScroll ??
    window.scrollY ??
    document.documentElement.scrollTop ??
    0;
  const maxScroll = Math.max(
    0,
    (document.scrollingElement?.scrollHeight ?? document.documentElement.scrollHeight) -
      window.innerHeight
  );
  scrollToY(Math.min(maxScroll, Math.max(0, current + delta)), immediate);
}

export function scrollToSectionEl(el: HTMLElement, offset = -72) {
  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, force: true });
    return;
  }
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
  window.scrollTo({ top, behavior: "smooth" });
}
