"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import { PINNED_PROJECTS } from "@/data/projects";
import { SITE_LINKS } from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: "NAVIGATION" | "SYSTEMS" | "ACTIONS";
  label: string;
  meta: string;
  keywords: string;
  icon: "nav" | "code" | "cpu" | "layers" | "terminal" | "user" | "mail" | "copy" | "theme" | "external";
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

function CommandIcon({ type }: { type: CommandItem["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0 opacity-80";
  switch (type) {
    case "code":
      return <Code2 className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "user":
      return <User className={cls} />;
    case "mail":
      return <Mail className={cls} />;
    case "copy":
      return <Copy className={cls} />;
    case "theme":
      return <Sun className={cls} />;
    case "external":
      return <ExternalLink className={cls} />;
    default:
      return <ArrowRight className={cls} />;
  }
}

export default function CommandPalette({
  open,
  onClose,
  theme,
  toggleTheme,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const router = useRouter();

  const items = useMemo<CommandItem[]>(() => {
    const goToSection = (id: string) => {
      onClose();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(`/#${id}`);
      }
    };

    const nav: CommandItem[] = [
      { id: "nav-hero", group: "NAVIGATION", label: "Hero / Overview", meta: "01", keywords: "home top hero kashif", icon: "nav", run: () => goToSection("hero") },
      { id: "nav-projects", group: "NAVIGATION", label: "Selected Systems & Builds", meta: "02", keywords: "projects work repos github nexus", icon: "code", run: () => goToSection("projects") },
      { id: "nav-stack", group: "NAVIGATION", label: "Systems Stack Matrix", meta: "03", keywords: "stack skills tech topology orbit", icon: "layers", run: () => goToSection("stack") },
      { id: "nav-decisions", group: "NAVIGATION", label: "Engineering Decisions", meta: "04", keywords: "decisions architecture risk simulator notes", icon: "terminal", run: () => goToSection("decisions") },
      { id: "nav-about", group: "NAVIGATION", label: "About & Principles", meta: "05", keywords: "about bio education bca dehradun", icon: "user", run: () => goToSection("about") },
      { id: "nav-contact", group: "NAVIGATION", label: "Contact & Dispatch", meta: "06", keywords: "contact email hire internship", icon: "mail", run: () => goToSection("contact") },
    ];

    const projects: CommandItem[] = PINNED_PROJECTS.map((p) => ({
      id: `repo-${p.id}`,
      group: "SYSTEMS",
      label: p.name,
      meta: p.code,
      keywords: `${p.name} ${p.tagline} ${p.category} ${p.stack.join(" ")}`.toLowerCase(),
      icon: p.featured ? "cpu" : "code",
      run: () => {
        onClose();
        window.open(p.liveUrl ?? p.repoUrl, "_blank", "noopener,noreferrer");
      },
    }));

    const actions: CommandItem[] = [
      {
        id: "act-theme",
        group: "ACTIONS",
        label: theme === "dark" ? "Switch to Light Monochrome" : "Switch to Dark Monochrome",
        meta: "THEME",
        keywords: "theme dark light mode contrast toggle",
        icon: "theme",
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        group: "ACTIONS",
        label: copiedEmail ? "Email copied to clipboard" : `Copy ${SITE_LINKS.email}`,
        meta: "COPY",
        keywords: "copy email address contact",
        icon: "copy",
        run: async () => {
          try {
            await navigator.clipboard.writeText(SITE_LINKS.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 650);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "act-github",
        group: "ACTIONS",
        label: "Open GitHub Profile",
        meta: "EXT",
        keywords: "github profile repositories source code",
        icon: "external",
        run: () => {
          onClose();
          window.open(SITE_LINKS.github, "_blank", "noopener,noreferrer");
        },
      },
      ...(SITE_LINKS.resumeUrl
        ? [
            {
              id: "act-resume",
              group: "ACTIONS" as const,
              label: "Open Resume (Google Drive)",
              meta: "PDF",
              keywords: "resume cv pdf drive download hire internship",
              icon: "external" as const,
              run: () => {
                onClose();
                window.open(SITE_LINKS.resumeUrl, "_blank", "noopener,noreferrer");
              },
            },
          ]
        : []),
      {
        id: "act-email",
        group: "ACTIONS",
        label: "Draft Email in Mail Client",
        meta: "MAIL",
        keywords: "mailto send email hire internship",
        icon: "mail",
        run: () => {
          onClose();
          window.location.href = `mailto:${SITE_LINKS.email}?subject=Engineering%20Opportunity`;
        },
      },
    ];

    return [...nav, ...projects, ...actions];
  }, [onClose, router, theme, toggleTheme, copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
      e.preventDefault();
      filtered[safeActiveIndex].run();
    }
  };

  const groups: CommandItem["group"][] = ["NAVIGATION", "SYSTEMS", "ACTIONS"];

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onCancel={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
      onKeyDown={handleKeyDown}
      aria-label="Command palette"
      className="ka-dialog max-w-[600px]"
    >
      <div className="flex flex-col bg-[var(--bg)] text-[var(--ink)]">
        {/* Search header */}
        <div className="flex items-center gap-3 border-b border-[var(--rule-strong)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <label htmlFor="ka-cmd-input" className="sr-only">
            Search commands, sections, and repositories
          </label>
          <input
            ref={inputRef}
            id="ka-cmd-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, repository, or action..."
            className="w-full bg-transparent font-mono text-[13px] tracking-[0.02em] text-[var(--ink)] placeholder:text-[var(--subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--rule)] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center font-mono text-[11px] tracking-[0.12em] text-[var(--subtle)]">
              NO MATCHING COMMAND FOR &quot;{query.toUpperCase()}&quot;
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((i) => i.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <div className="px-2.5 pb-1 pt-2 font-mono text-[9.5px] tracking-[0.16em] text-[var(--subtle)]">
                    [ {group} ]
                  </div>
                  <div className="space-y-0.5">
                    {groupItems.map((item) => {
                      const idx = filtered.indexOf(item);
                      const isActive = idx === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                              : "text-[var(--ink)] hover:bg-[var(--surface)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {item.id === "act-theme" ? (
                              theme === "dark" ? (
                                <Sun className="h-3.5 w-3.5 shrink-0 opacity-85" />
                              ) : (
                                <Moon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                              )
                            ) : item.id === "act-copy-email" && copiedEmail ? (
                              <Check className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <CommandIcon type={item.icon} />
                            )}
                            <span className="truncate font-mono text-[12px] tracking-[0.03em]">
                              {item.label}
                            </span>
                          </span>
                          <span
                            className={`shrink-0 rounded-[2px] border px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] ${
                              isActive
                                ? "border-current/35 opacity-90"
                                : "border-[var(--rule)] text-[var(--subtle)]"
                            }`}
                          >
                            {item.meta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] bg-[var(--surface)] px-4 py-2 font-mono text-[9.5px] tracking-[0.12em] text-[var(--subtle)]">
          <div className="flex items-center gap-3">
            <span>↑↓ NAVIGATE</span>
            <span>↵ EXECUTE</span>
            <span>ESC CLOSE</span>
          </div>
          <span>CMD_PALETTE // KA</span>
        </div>
      </div>
    </dialog>
  );
}
