"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import BorderBeam from "@/components/tech/BorderBeam";
import { useMonochromeTheme } from "./PortfolioShell";

interface NavItem { label: string; href: string; external?: boolean; }
const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "STACK", href: "/#stack" },
  { label: "NEXUS", href: "https://github.com/kashifahmed-dev/nexus", external: true },
  { label: "GITHUB", href: "https://github.com/kashifahmed-dev", external: true },
];

export default function Navbar() {
  const { theme, toggleTheme } = useMonochromeTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<"home" | "projects" | "stack">("home");

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, sy / max)) : 0);
      if (pathname !== "/") return;
      const pEl = document.getElementById("projects");
      const sEl = document.getElementById("stack");
      const y = sy + window.innerHeight * 0.35;
      if (sEl && y >= sEl.offsetTop) setActiveSection("stack");
      else if (pEl && y >= pEl.offsetTop) setActiveSection("projects");
      else setActiveSection("home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && activeSection === "home";
    if (href === "/#projects") return pathname === "/projects" || (pathname === "/" && activeSection === "projects");
    if (href === "/#stack") return pathname === "/" && activeSection === "stack";
    return pathname.startsWith(href);
  };
  const ease = "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <header className={`pointer-events-none sticky top-0 z-40 h-[72px] w-full ${ease} ${scrolled ? "px-3 pt-3 sm:px-5" : "px-0 pt-0"}`}>
      <div
        className={`pointer-events-auto relative mx-auto w-full overflow-visible ${ease} ${
          scrolled
            ? "h-[58px] max-w-[1060px] rounded-full border border-[var(--rule-strong)] bg-[var(--bg)]/84 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.48)] backdrop-blur-xl"
            : "h-[72px] max-w-full rounded-none border-b border-[var(--rule)] bg-[var(--bg)]/92 backdrop-blur-md"
        }`}
      >
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[var(--ink)]/45 transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`} style={{ transform: `scaleX(${progress})` }} />
        <span aria-hidden="true" className={`pointer-events-none absolute -bottom-[7px] left-[10px] font-mono text-[11px] leading-none text-[var(--subtle)] transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`}>+</span>
        <span aria-hidden="true" className={`pointer-events-none absolute -bottom-[7px] right-[10px] font-mono text-[11px] leading-none text-[var(--subtle)] transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`}>+</span>
        {scrolled && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-7 bottom-0 h-[1.5px] overflow-hidden rounded-full bg-[var(--rule)]/40">
            <span className="block h-full w-full origin-left bg-[var(--ink)]/65 transition-transform duration-150" style={{ transform: `scaleX(${progress})` }} />
          </span>
        )}

        <div className={`grid h-full w-full grid-cols-[1fr_auto] items-stretch ${ease} ${scrolled ? "lg:grid-cols-[240px_1fr_210px]" : "lg:grid-cols-[290px_1fr_250px]"}`}>
          <Link href="/" aria-label="Kashif Ahmead — Home" className={`group flex items-center ${ease} ${scrolled ? "gap-2.5 pl-2.5 pr-4 lg:border-r lg:border-transparent" : "gap-3.5 px-4 sm:px-6 lg:border-r lg:border-[var(--rule)]"}`}>
            <span className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-[var(--rule-strong)] bg-[var(--surface)] ${ease} ${scrolled ? "h-9 w-11 rounded-full" : "h-11 w-14 rounded-[4px]"}`}>
              <BorderBeam duration={5.5} />
              <svg width="34" height="24" viewBox="0 0 28 20" fill="none" aria-hidden="true" className={`relative z-10 text-[var(--ink)] transition-transform duration-300 group-hover:scale-105 ${scrolled ? "h-[18px] w-[24px]" : "h-[24px] w-[34px]"}`}>
                <path d="M1.5 18.5V1.5H5.2V8.6L11.6 1.5H16L8.8 9.4L16.3 18.5H11.8L5.2 10.6V18.5H1.5Z" fill="currentColor" />
                <path d="M15.4 18.5L20.8 1.5H24.2L27.8 18.5H24.4L23.5 14.2H19.2L18 18.5H15.4ZM20.1 11.4H23L21.9 5.8L20.1 11.4Z" fill="currentColor" />
              </svg>
            </span>
            <div className="flex flex-col leading-tight">
              <span className={`font-mono font-medium tracking-[0.14em] text-[var(--ink)] transition-all duration-300 ${scrolled ? "text-[10.5px]" : "text-[11px]"}`}>KASHIF AHMEAD {"//"}</span>
              <span className={`overflow-hidden font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] transition-all duration-300 ${scrolled ? "max-h-0 opacity-0" : "max-h-5 opacity-100"}`}>SYS_ENG {"//"} [2026]</span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center justify-center gap-0.5 px-3 lg:flex">
            {NAV_ITEMS.map((item, idx) => {
              const active = !item.external && isActive(item.href);
              const cls = active
                ? "rounded-full bg-[var(--pill-bg)] px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--pill-ink)] transition-all duration-200 hover:opacity-90"
                : "rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)] transition-all duration-200 hover:bg-[var(--surface)]/80 hover:text-[var(--ink)]";
              return (
                <div key={item.label} className="flex items-center">
                  {idx > 0 && <span aria-hidden="true" className={`h-3 w-px bg-[var(--rule)] transition-all duration-300 ${scrolled ? "mx-1 opacity-35" : "mx-2 opacity-100"}`} />}
                  {item.external ? <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>{item.label}</a> : <Link href={item.href} className={cls}>{item.label}</Link>}
                </div>
              );
            })}
          </nav>
          <div className={`flex items-center justify-end gap-2 ${ease} ${scrolled ? "pl-2 pr-2.5 lg:border-l lg:border-transparent" : "px-4 sm:px-5 lg:border-l lg:border-[var(--rule)]"}`}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light monochrome theme" : "Switch to dark monochrome theme"}
              className={`inline-flex cursor-pointer items-center justify-center border border-[var(--rule)] text-[var(--ink)] transition-all duration-300 hover:border-[var(--rule-strong)] hover:bg-[var(--surface)] ${scrolled ? "h-9 w-9 rounded-full" : "h-10 w-10 rounded-[3px]"}`}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="mailto:kashif.ahmead@itmdrdn.in?subject=Engineering%20Opportunity"
              className={`group relative hidden items-center justify-center overflow-hidden border border-[var(--rule-strong)] bg-[var(--surface)] px-4 font-mono text-[11px] tracking-[0.12em] text-[var(--ink)] transition-all duration-300 hover:border-[var(--ink)] hover:text-[var(--bg)] sm:inline-flex ${scrolled ? "h-9 rounded-full" : "h-10 rounded-[3px]"}`}
            >
              <BorderBeam duration={7} delay={1.5} />
              <span aria-hidden="true" className="pointer-events-none absolute inset-[1px] z-[1] rounded-[inherit] bg-[var(--ink)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <span className="relative z-10">GET IN TOUCH</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex cursor-pointer items-center justify-center border border-[var(--rule)] text-[var(--ink)] transition-all duration-300 lg:hidden ${scrolled ? "h-9 w-9 rounded-full" : "h-10 w-10 rounded-[3px]"}`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className={`pointer-events-auto mx-auto overflow-hidden border border-[var(--rule)] bg-[var(--bg)]/95 px-5 py-4 backdrop-blur-xl transition-all duration-300 lg:hidden ${scrolled ? "mt-2 max-w-[1060px] rounded-3xl border-[var(--rule-strong)] shadow-xl" : "border-x-0 border-t-0"}`}>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = !item.external && isActive(item.href);
              const cls = "flex items-center justify-between border-b border-[var(--rule)] py-2.5 font-mono text-[12px] tracking-[0.12em] text-[var(--ink)] last:border-b-0";
              return item.external ? (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className={cls}><span>{item.label}</span></a>
              ) : (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className={cls}>
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />}
                </Link>
              );
            })}
            <a href="mailto:kashif.ahmead@itmdrdn.in?subject=Engineering%20Opportunity" className="mt-2 inline-flex h-10 items-center justify-center rounded-full border border-[var(--rule-strong)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink)]">GET IN TOUCH</a>
          </nav>
        </div>
      )}
    </header>
  );
}