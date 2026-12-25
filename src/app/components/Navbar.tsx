"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import BorderBeam from "@/components/tech/BorderBeam";
import { useMonochromeTheme } from "./PortfolioShell";

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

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
  const [activeSection, setActiveSection] = useState<"home" | "projects" | "stack">("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const projectsEl = document.getElementById("projects");
    const stackEl = document.getElementById("stack");
    const handleScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      if (stackEl && y >= stackEl.offsetTop) {
        setActiveSection("stack");
      } else if (projectsEl && y >= projectsEl.offsetTop) {
        setActiveSection("projects");
      } else {
        setActiveSection("home");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && activeSection === "home";
    if (href === "/#projects") return pathname === "/projects" || (pathname === "/" && activeSection === "projects");
    if (href === "/#stack") return pathname === "/" && activeSection === "stack";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] w-full border-b border-[var(--rule)] bg-[var(--bg)]/92 backdrop-blur-md">
      <div className="relative grid h-full w-full grid-cols-[1fr_auto] items-stretch lg:grid-cols-[290px_1fr_250px]">
        {/* Corner crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[7px] left-[10px] font-mono text-[11px] leading-none text-[var(--subtle)]"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[7px] right-[10px] font-mono text-[11px] leading-none text-[var(--subtle)]"
        >
          +
        </span>

        {/* Brand cell with larger auto-animated KA monogram badge */}
        <Link
          href="/"
          className="group flex items-center gap-3.5 px-4 sm:px-6 lg:border-r lg:border-[var(--rule)]"
          aria-label="Kashif Ahmead — Home"
        >
          <span className="relative flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)]">
            <BorderBeam duration={5.5} />
            <svg
              width="34"
              height="24"
              viewBox="0 0 28 20"
              fill="none"
              aria-hidden="true"
              className="relative z-10 text-[var(--ink)] transition-transform duration-300 group-hover:scale-105"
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
          <div className="flex flex-col leading-tight">
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--ink)]">
              KASHIF AHMEAD {"//"}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--muted)]">
              SYS_ENG {"//"} [2026]
            </span>
          </div>
        </Link>

        {/* Center nav cell (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-1 px-4 lg:flex"
        >
          {NAV_ITEMS.map((item, idx) => {
            const active = !item.external && isActive(item.href);
            const cls = active
              ? "rounded-full bg-[var(--pill-bg)] px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--pill-ink)] transition-opacity hover:opacity-90"
              : "rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]";

            return (
              <div key={item.label} className="flex items-center">
                {idx > 0 && (
                  <span aria-hidden="true" className="mx-2 h-3 w-px bg-[var(--rule)]" />
                )}
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link href={item.href} className={cls}>
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right utility cell */}
        <div className="flex items-center justify-end gap-2.5 px-4 sm:px-5 lg:border-l lg:border-[var(--rule)]">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light monochrome theme" : "Switch to dark monochrome theme"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--surface)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="mailto:kashif.ahmead@itmdrdn.in?subject=Engineering%20Opportunity"
            className="group relative hidden h-10 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-4 font-mono text-[11px] tracking-[0.12em] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:text-[var(--bg)] sm:inline-flex"
          >
            <BorderBeam duration={7} delay={1.5} />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[1px] z-[1] rounded-[inherit] bg-[var(--ink)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span className="relative z-10">GET IN TOUCH</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--rule)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-b border-[var(--rule)] bg-[var(--bg)] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = !item.external && isActive(item.href);
              const cls =
                "flex items-center justify-between border-b border-[var(--rule)] py-2.5 font-mono text-[12px] tracking-[0.12em] text-[var(--ink)] last:border-b-0";
              return item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className={cls}
                >
                  <span>{item.label}</span>
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cls}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 bg-[var(--ink)]" />}
                </Link>
              );
            })}
            <a
              href="mailto:kashif.ahmead@itmdrdn.in?subject=Engineering%20Opportunity"
              className="mt-2 inline-flex h-10 items-center justify-center rounded-[3px] border border-[var(--rule-strong)] font-mono text-[11px] tracking-[0.12em] text-[var(--ink)]"
            >
              GET IN TOUCH
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
