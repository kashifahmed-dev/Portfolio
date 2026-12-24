"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_LINKS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Work", href: "#work", id: "work" },
  { label: "Engineering", href: "#engineering", id: "engineering" },
  { label: "Stack", href: "#stack", id: "stack" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0A0A0A]/14 bg-[#F1F0EC]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="container-x flex h-[72px] items-center justify-between gap-4"
      >
        {/* Simple typographic KA identity */}
        <a
          href="#top"
          aria-label="Kashif Ahmead — Home"
          className="group inline-flex min-h-[44px] items-center gap-3 pr-2"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center border border-[#0A0A0A] bg-[#0A0A0A] font-mono text-[12px] font-medium tracking-[0.06em] text-[#F1F0EC] transition-colors duration-200 group-hover:bg-transparent group-hover:text-[#0A0A0A]"
          >
            KA
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
              Kashif Ahmead
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#62615C]">
              Field Notes · 2026
            </span>
          </span>
        </a>

        {/* Primary Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 text-[14px] font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center px-3.5 transition-colors duration-200",
                    isActive
                      ? "text-[#0A0A0A]"
                      : "text-[#62615C] hover:text-[#0A0A0A]",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 bottom-2.5 h-px bg-[#0A0A0A] transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Availability + Mobile Sheet Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 border border-[#0A0A0A]/16 px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors duration-200 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F1F0EC]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 bg-current"
            />
            <span>Internships 2026</span>
          </a>

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-expanded={sheetOpen}
            aria-controls="mobile-nav-sheet"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#0A0A0A]/20 text-[#0A0A0A] transition-colors duration-200 hover:border-[#0A0A0A] md:hidden cursor-pointer"
          >
            <Menu className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>
        </div>
      </nav>

      {/* Accessible Mobile Navigation Sheet */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="mobile-nav-sheet"
        >
          <div
            className="fixed inset-0 bg-[#0A0A0A]/45"
            onClick={() => setSheetOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-[320px] flex-col justify-between border-l border-[#0A0A0A]/14 bg-[#F1F0EC] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#0A0A0A]/14 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#62615C]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#0A0A0A]/20 text-[#0A0A0A] cursor-pointer"
                >
                  <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </button>
              </div>

              <ul className="mt-4 flex flex-col">
                {NAV_LINKS.map((link, idx) => (
                  <li key={link.id} className="border-b border-[#0A0A0A]/10">
                    <a
                      href={link.href}
                      onClick={() => setSheetOpen(false)}
                      className="flex min-h-[48px] items-center justify-between text-[16px] font-medium text-[#0A0A0A]"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[11px] text-[#62615C]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-[#0A0A0A]/14 pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#62615C]">
              <div className="flex items-center gap-2 text-[#0A0A0A]">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#0A0A0A]" />
                <span>Open to 2026 internships</span>
              </div>
              <div className="flex flex-col gap-1">
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="min-h-[44px] inline-flex items-center text-[#0A0A0A] underline underline-offset-4"
                >
                  {SITE_LINKS.email}
                </a>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center text-[#0A0A0A] underline underline-offset-4"
                >
                  github.com/kashifahmed-dev
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
