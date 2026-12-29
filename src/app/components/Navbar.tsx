"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, Command, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { SITE_LINKS } from "@/data/portfolio";
import BorderBeam from "@/components/tech/BorderBeam";
import Magnet from "@/components/Magnet";
import { useMonochromeTheme } from "./PortfolioShell";
import { scrollToSectionEl, scrollToY, subscribeLenisScroll } from "@/lib/lenisBridge";

interface NavItem {
  label: string;
  href: string;
  sectionId: "home" | "projects" | "stack" | "decisions" | "about" | "contact";
}

const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "/", sectionId: "home" },
  { label: "PROJECTS", href: "/#projects", sectionId: "projects" },
  { label: "STACK", href: "/#stack", sectionId: "stack" },
  { label: "NOTES", href: "/#decisions", sectionId: "decisions" },
  { label: "ABOUT", href: "/#about", sectionId: "about" },
  { label: "CONTACT", href: "/#contact", sectionId: "contact" },
];

export default function Navbar() {
  const { theme, toggleTheme, openCommandPalette } = useMonochromeTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavItem["sectionId"]>("home");

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 24);
      if (pathname !== "/") return;

      const triggerOffset = window.innerHeight * 0.35;
      const ordered: { id: string; key: NavItem["sectionId"] }[] = [
        { id: "projects", key: "projects" },
        { id: "stack", key: "stack" },
        { id: "decisions", key: "decisions" },
        { id: "about", key: "about" },
        { id: "contact", key: "contact" },
      ];
      let next: NavItem["sectionId"] = "home";
      for (const item of ordered) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          next = item.key;
        }
      }
      const scrollingEl = document.scrollingElement ?? document.documentElement;
      const maxScroll = Math.max(0, scrollingEl.scrollHeight - window.innerHeight);
      if (maxScroll > 0 && sy >= maxScroll - 24) {
        next = "contact";
      }
      setActiveSection(next);
    };
    onScroll();
    const unsubLenis = subscribeLenisScroll(() => onScroll());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      unsubLenis();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavItem["sectionId"]
  ) => {
    setMobileOpen(false);
    if (pathname !== "/") return;
    if (sectionId === "home") {
      e.preventDefault();
      scrollToY(0);
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      e.preventDefault();
      scrollToSectionEl(target, -72);
    }
  };

  const isActive = (item: NavItem) => {
    if (pathname === "/projects") return item.sectionId === "projects";
    return pathname === "/" && activeSection === item.sectionId;
  };

  const ease = "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <header
      className={`pointer-events-none sticky top-0 z-40 h-[72px] w-full ${ease} ${
        scrolled ? "px-3 pt-3 sm:px-5" : "px-0 pt-0"
      }`}
    >
      <div
        className={`pointer-events-auto relative mx-auto w-full overflow-visible ${ease} ${
          scrolled
            ? "h-[58px] max-w-[1140px] rounded-full border border-[var(--rule-strong)] bg-[var(--surface-glass)] shadow-[0_14px_38px_-14px_rgba(0,0,0,0.48)] backdrop-blur-md"
            : "h-[72px] max-w-full rounded-none border-b border-[var(--rule)] bg-[var(--surface-glass)] backdrop-blur-md"
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-[7px] left-[10px] font-mono text-[11px] leading-none text-[var(--subtle)] transition-opacity duration-300 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
        >
          +
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-[7px] right-[10px] font-mono text-[11px] leading-none text-[var(--subtle)] transition-opacity duration-300 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
        >
          +
        </span>

        <div
          className={`grid h-full w-full grid-cols-[minmax(0,1fr)_auto] items-stretch ${ease} ${
            scrolled
              ? "lg:grid-cols-[225px_1fr_240px]"
              : "lg:grid-cols-[270px_1fr_280px]"
          }`}
        >
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "home")}
            aria-label="Kashif Ahmead — Home"
            className={`group flex min-w-0 items-center ${ease} ${
              scrolled
                ? "gap-2 pl-2 pr-2 sm:gap-2.5 sm:pl-2.5 sm:pr-3 lg:border-r lg:border-transparent"
                : "gap-2.5 px-3 sm:gap-3.5 sm:px-6 lg:border-r lg:border-[var(--rule)]"
            }`}
          >
            <span
              className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-[var(--rule-strong)] bg-[var(--surface)] ${ease} ${
                scrolled ? "h-9 w-11 rounded-full" : "h-9 w-11 rounded-[4px] sm:h-11 sm:w-14"
              }`}
            >
              {!scrolled && <BorderBeam duration={5.5} />}
              <svg
                width="34"
                height="24"
                viewBox="0 0 28 20"
                fill="none"
                aria-hidden="true"
                className={`relative z-10 text-[var(--ink)] transition-transform duration-300 group-hover:scale-105 ${
                  scrolled ? "h-[18px] w-[24px]" : "h-[18px] w-[24px] sm:h-[24px] sm:w-[34px]"
                }`}
              >
                <path
                  d="M1.5 18.5V1.5H5.2V8.6L11.6 1.5H16L8.8 9.4L16.3 18.5H11.8L5.2 10.6V18.5H1.5Z"
                  fill="currentColor"
                />
                <path
                  d="M15.4 18.5L20.8 1.5H24.2L27.8 18.5H24.4L23.5 14.2H19.2L18 18.5H15.4ZM20.1 11.4H23L21.9 5.8L20.1 11.4Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <div className="flex min-w-0 flex-col leading-tight">
              <span
                className={`whitespace-nowrap font-mono font-medium tracking-[0.12em] text-[var(--ink)] transition-all duration-300 ${
                  scrolled ? "text-[10.5px]" : "text-[11px]"
                }`}
              >
                KASHIF
                <span className="hidden sm:inline">{" AHMEAD //"}</span>
              </span>
              <span
                className={`hidden overflow-hidden whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] transition-all duration-300 sm:block ${
                  scrolled ? "max-h-0 opacity-0" : "max-h-5 opacity-100"
                }`}
              >
                SYS_ENG {"//"} [2026]
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center justify-center gap-0.5 px-2 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10.5px] tracking-[0.12em] transition-colors duration-200 ${
                    active
                      ? "font-medium text-[var(--pill-ink)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--pill-bg)]"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            className={`flex shrink-0 items-center justify-end gap-1.5 sm:gap-2 ${ease} ${
              scrolled
                ? "pl-1.5 pr-2 sm:pl-2 sm:pr-2.5 lg:border-l lg:border-transparent"
                : "px-2.5 sm:px-5 lg:border-l lg:border-[var(--rule)]"
            }`}
          >
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              title="Command palette (Ctrl+K)"
              className={`hidden cursor-pointer items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)]/70 px-2.5 font-mono text-[10px] tracking-[0.1em] text-[var(--muted)] transition-all duration-200 hover:border-[var(--rule-strong)] hover:text-[var(--ink)] sm:inline-flex ${
                scrolled ? "h-9 rounded-full" : "h-10 rounded-[3px]"
              }`}
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light monochrome theme"
                  : "Switch to dark monochrome theme"
              }
              className={`inline-flex cursor-pointer items-center justify-center border border-[var(--rule)] text-[var(--ink)] transition-all duration-300 hover:border-[var(--rule-strong)] hover:bg-[var(--surface)] ${
                scrolled ? "h-9 w-9 rounded-full" : "h-10 w-10 rounded-[3px]"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="hidden sm:inline-block">
              <Magnet padding={36} magnetStrength={4} maxOffset={6}>
                <a
                  href={`mailto:${SITE_LINKS.email}?subject=Engineering%20Opportunity`}
                  className={`group relative inline-flex items-center justify-center overflow-hidden border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 font-mono text-[10.5px] tracking-[0.12em] text-[var(--ink)] transition-all duration-300 hover:border-[var(--ink)] hover:text-[var(--bg)] ${
                    scrolled ? "h-9 rounded-full" : "h-10 rounded-[3px]"
                  }`}
                >
                  {!scrolled && <BorderBeam duration={7} delay={1.5} />}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[1px] z-[1] rounded-[inherit] bg-[var(--ink)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span className="relative z-10 whitespace-nowrap">GET IN TOUCH</span>
                </a>
              </Magnet>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex cursor-pointer items-center justify-center border border-[var(--rule)] text-[var(--ink)] transition-all duration-300 lg:hidden ${
                scrolled ? "h-9 w-9 rounded-full" : "h-10 w-10 rounded-[3px]"
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`pointer-events-auto mx-auto overflow-hidden border border-[var(--rule)] bg-[var(--bg)]/96 px-5 py-4 backdrop-blur-xl transition-all duration-300 lg:hidden ${
            scrolled
              ? "mt-2 max-w-[1140px] rounded-3xl border-[var(--rule-strong)] shadow-xl"
              : "border-x-0 border-t-0"
          }`}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className="flex items-center justify-between border-b border-[var(--rule)] py-2.5 font-mono text-[12px] tracking-[0.12em] text-[var(--ink)] last:border-b-0"
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
                  )}
                </Link>
              );
            })}
            {SITE_LINKS.resumeUrl ? (
              <a
                href={SITE_LINKS.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--rule-strong)] bg-[var(--surface)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RESUME</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-dashed border-[var(--rule-strong)] font-mono text-[11px] tracking-[0.12em] text-[var(--muted)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RESUME</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCommandPalette();
              }}
              className="mt-1 inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--rule)] font-mono text-[11px] tracking-[0.12em] text-[var(--muted)]"
            >
              <Command className="h-3.5 w-3.5" />
              <span>COMMAND PALETTE</span>
            </button>
            <a
              href={`mailto:${SITE_LINKS.email}?subject=Engineering%20Opportunity`}
              className="mt-1 inline-flex h-10 items-center justify-center rounded-full bg-[var(--pill-bg)] font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--pill-ink)]"
            >
              GET IN TOUCH
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}