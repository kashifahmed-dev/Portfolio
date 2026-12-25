"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Cpu,
  Globe,
  Layers,
  Maximize2,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import {
  PINNED_PROJECTS,
  PROJECT_CATEGORIES,
  type PinnedProject,
  type ProjectCategory,
} from "@/data/projects";
import BorderBeam from "@/components/tech/BorderBeam";
import DecryptedText from "@/components/tech/DecryptedText";
import SpotlightCard from "@/components/tech/SpotlightCard";
import DotGrid from "@/components/DotGrid";
import ShinyText from "@/components/ShinyText";
import GlareHover from "@/components/GlareHover";
import Magnet from "@/components/Magnet";
import { AnimeStaggerGrid } from "@/app/components/ScrollReveal";
import { useMonochromeTheme } from "@/app/components/PortfolioShell";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LanguageBar({ project }: { project: PinnedProject }) {
  return (
    <div className="space-y-2">
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--rule)]">
        {project.languages.map((lang) => (
          <div
            key={lang.name}
            style={{ width: `${lang.percent}%`, backgroundColor: lang.shade }}
            title={`${lang.name}: ${lang.percent}%`}
            className="transition-all duration-500"
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)]">
        {project.languages.map((lang) => (
          <span key={lang.name} className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: lang.shade }}
            />
            <span className="text-[var(--ink)]">{lang.name}</span>
            <span className="tabular-nums text-[var(--subtle)]">{lang.percent}%</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function NexusSchematic({
  activeLayer,
  onSelectLayer,
}: {
  activeLayer: string;
  onSelectLayer: (id: string) => void;
}) {
  const isCloud = activeLayer === "cloud" || activeLayer === "security";
  const isWeb = activeLayer === "web" || activeLayer === "security";
  const isDesktop = activeLayer === "desktop";

  return (
    <div className="relative flex flex-col justify-between rounded-[5px] border border-[var(--rule)] bg-[var(--bg)]/90 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
        <span>ARCHITECTURE // CLICK NODE</span>
        <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--ink)]" />
          WS_BRIDGE_LIVE
        </span>
      </div>

      <svg
        viewBox="0 0 420 184"
        fill="none"
        className="w-full"
        role="img"
        aria-label="Nexus 3-tier system architecture schematic. Click nodes to inspect layers."
      >
        {/* Hairline rails */}
        <line x1="120" y1="62" x2="156" y2="62" stroke="var(--rule-strong)" strokeWidth="1.2" />
        <line x1="264" y1="62" x2="300" y2="62" stroke="var(--rule-strong)" strokeWidth="1.2" />
        <line x1="210" y1="106" x2="210" y2="132" stroke="var(--rule-strong)" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Animated monochrome signal pulses */}
        <line
          x1="120"
          y1="62"
          x2="156"
          y2="62"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="10 32"
          className="animate-beam-pulse"
        />
        <line
          x1="264"
          y1="62"
          x2="300"
          y2="62"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="10 32"
          style={{ animationDelay: "1.1s" }}
          className="animate-beam-pulse"
        />
        <line
          x1="210"
          y1="102"
          x2="210"
          y2="132"
          stroke="var(--ink)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="6 20"
          style={{ animationDelay: "0.55s" }}
          className="animate-beam-pulse"
        />

        {/* Node 1: Clients / Web UI */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Inspect Web UI layer"
          onClick={() => onSelectLayer("web")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("web");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <rect
            x="10"
            y="22"
            width="110"
            height="80"
            rx="4"
            fill="var(--surface)"
            stroke={isWeb ? "var(--ink)" : "var(--rule-strong)"}
            strokeWidth={isWeb ? "1.6" : "1"}
            className="transition-all duration-300"
          />
          <text x="65" y="47" textAnchor="middle" fill="var(--subtle)" fontSize="8" fontFamily="monospace">
            TIER_01
          </text>
          <text x="65" y="65" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="monospace">
            NEXT.JS 16
          </text>
          <text x="65" y="82" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="monospace">
            MCP / WEB UI
          </text>
        </g>

        {/* Node 2: Cloud Relay */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Inspect Cloud Relay layer"
          onClick={() => onSelectLayer("cloud")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("cloud");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <rect
            x="156"
            y="22"
            width="108"
            height="80"
            rx="4"
            fill="var(--surface)"
            stroke={isCloud ? "var(--ink)" : "var(--rule-strong)"}
            strokeWidth={isCloud ? "1.6" : "1"}
            className="transition-all duration-300"
          />
          <text x="210" y="47" textAnchor="middle" fill="var(--subtle)" fontSize="8" fontFamily="monospace">
            TIER_02
          </text>
          <text x="210" y="65" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="monospace">
            WS RELAY
          </text>
          <text x="210" y="82" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="monospace">
            NODE + PRISMA 7
          </text>
        </g>

        {/* Node 3: Local Windows Companion */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Inspect Windows Agent layer"
          onClick={() => onSelectLayer("desktop")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("desktop");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <rect
            x="300"
            y="22"
            width="110"
            height="80"
            rx="4"
            fill="var(--surface)"
            stroke={isDesktop ? "var(--ink)" : "var(--rule-strong)"}
            strokeWidth={isDesktop ? "1.6" : "1"}
            className="transition-all duration-300"
          />
          <text x="355" y="47" textAnchor="middle" fill="var(--subtle)" fontSize="8" fontFamily="monospace">
            TIER_03
          </text>
          <text x="355" y="65" textAnchor="middle" fill="var(--ink)" fontSize="10.5" fontWeight="600" fontFamily="monospace">
            .NET 10 + UI
          </text>
          <text x="355" y="82" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="monospace">
            WINDOWS AGENT
          </text>
        </g>

        {/* Bottom Data & Security Bus */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Inspect Security and MCP bus"
          onClick={() => onSelectLayer("security")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("security");
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <rect
            x="76"
            y="132"
            width="268"
            height="38"
            rx="4"
            fill="var(--surface)"
            stroke={activeLayer === "security" ? "var(--ink)" : "var(--rule)"}
            strokeWidth={activeLayer === "security" ? "1.5" : "1"}
            className="transition-all duration-300"
          />
          <text x="210" y="155" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="monospace">
            NEON POSTGRES · UPSTASH REDIS · SUDO PIN · LOCAL STORAGE
          </text>
        </g>
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-3 font-mono text-[10px] tracking-[0.1em] text-[var(--subtle)]">
        <span>GROQ + GEMINI + MCP</span>
        <span>OFFLINE IMAGE VAULT</span>
      </div>
    </div>
  );
}

function ProjectDossierModal({
  project,
  onClose,
}: {
  project: PinnedProject | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="dossier-modal-title"
      className="ka-dialog"
    >
      {project && (
        <div className="flex max-h-[calc(100dvh-40px)] flex-col bg-[var(--bg)] text-[var(--ink)]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--rule-strong)] bg-[var(--surface)] px-5 py-4 sm:px-7">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                <span className="rounded-[2px] bg-[var(--pill-bg)] px-2 py-0.5 font-medium text-[var(--pill-ink)]">
                  {project.code}
                </span>
                <span>{project.category}</span>
                {project.version && (
                  <span className="rounded-[2px] border border-[var(--rule-strong)] px-2 py-0.5 text-[var(--ink)]">
                    {project.version}
                  </span>
                )}
              </div>
              <h3
                id="dossier-modal-title"
                className="text-[clamp(1.4rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-[var(--ink)]"
              >
                {project.name}
              </h3>
              <p className="font-mono text-[11.5px] text-[var(--muted)]">
                {project.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project dossier"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--rule-strong)] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            <p className="text-[15px] leading-[1.7] text-[var(--muted)]">
              {project.description}
            </p>

            <div className="space-y-2.5 rounded-[5px] border border-[var(--rule)] bg-[var(--surface)]/55 p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                <Layers className="h-3.5 w-3.5" />
                <span>VERIFIED HIGHLIGHTS</span>
              </div>
              <ul className="space-y-2 text-[13.5px] leading-[1.6] text-[var(--muted)]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.architecture && (
              <div className="space-y-3">
                <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                  [ SYSTEM LAYERS ]
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((layer) => (
                    <div
                      key={layer.id}
                      className="rounded-[4px] border border-[var(--rule)] bg-[var(--surface)]/45 p-4"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em]">
                        <span className="font-semibold text-[var(--ink)]">{layer.label}</span>
                        <span className="text-[var(--subtle)]">{layer.path}</span>
                      </div>
                      <p className="mt-2 text-[12.5px] leading-[1.55] text-[var(--muted)]">
                        {layer.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-5 border-t border-[var(--rule)] pt-5 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                  STACK
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                  VERIFIED LANGUAGE SPLIT
                </div>
                <LanguageBar project={project} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule-strong)] bg-[var(--surface)] px-5 py-4 sm:px-7">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--subtle)]">
              ESC TO CLOSE // {project.code}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-[var(--pill-bg)] px-4 font-mono text-[10.5px] font-medium tracking-[0.12em] text-[var(--pill-ink)] transition-opacity hover:opacity-90"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>LIVE DEMO</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--bg)] px-4 font-mono text-[10.5px] tracking-[0.12em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>SOURCE CODE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function ProjectsClient({ standalone = false }: { standalone?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("ALL");
  const [nexusLayer, setNexusLayer] = useState<string>("cloud");
  const [inspectedProject, setInspectedProject] = useState<PinnedProject | null>(null);
  const { theme } = useMonochromeTheme();

  const filtered =
    selectedCategory === "ALL"
      ? PINNED_PROJECTS
      : PINNED_PROJECTS.filter((p) => p.category === selectedCategory);

  const featuredProject = filtered.find((p) => p.featured);
  const gridProjects = filtered.filter((p) => !p.featured);
  const activeLayerObj =
    featuredProject?.architecture?.find((l) => l.id === nexusLayer) ??
    featuredProject?.architecture?.[0];

  const HeadingTag = standalone ? "h1" : "h2";

  return (
    <section
      id="projects"
      className="relative min-h-[calc(100dvh-72px)] w-full scroll-mt-[72px] overflow-hidden border-t border-[var(--rule)] px-4 py-14 sm:px-8 lg:px-10"
    >
      {/* React Bits interactive WebGL2 DotGrid background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-75">
        <DotGrid
          dotSize={2.4}
          gap={28}
          shape="square"
          baseColor={theme === "dark" ? "#2e2e34" : "#cfcdc6"}
          activeColor={theme === "dark" ? "#f4f3ef" : "#0a0a0a"}
          proximity={150}
          strength={0.75}
          glow={0.45}
          fade={0.35}
          opacity={0.7}
          clickShock={false}
        />
      </div>

      {/* Outer drafting frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-0 border border-[var(--rule)] sm:inset-5"
      >
        <span className="absolute -left-[5px] -top-[8px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        <span className="absolute -right-[5px] -top-[8px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        <span className="absolute -bottom-[8px] -left-[5px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        <span className="absolute -bottom-[8px] -right-[5px] font-mono text-[12px] text-[var(--subtle)]">+</span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] space-y-8 px-2 py-4 sm:px-4">
        {/* Header telemetry & title */}
        <div className="flex flex-col gap-6 border-b border-[var(--rule)] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
              <BorderBeam duration={8.5} />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
              <DecryptedText
                text="02 // PINNED GITHUB REPOSITORIES — 04 VERIFIED BUILDS"
                className="relative z-10"
              />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
            </div>

            <HeadingTag className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <ShinyText
                text="Selected Systems & Builds."
                color={theme === "dark" ? "#d9d8d3" : "#1c1c1e"}
                shineColor={theme === "dark" ? "#ffffff" : "#000000"}
                speed={3.6}
                delay={1.2}
                shineWidth={35}
              />
            </HeadingTag>

            <p className="max-w-[650px] text-[15px] leading-[1.62] text-[var(--muted)]">
              Pinned engineering work from{" "}
              <a
                href="https://github.com/kashifahmed-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[13px] text-[var(--ink)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:decoration-[var(--ink)]"
              >
                github.com/kashifahmed-dev
              </a>
              —spanning autonomous Windows AI agents, Next.js web platforms, and zero-framework desktop UI environments. Click any schematic node or dossier icon to inspect full architecture notes.
            </p>
          </div>

          {/* Interactive category filter bar with spring layoutId indicator */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)] p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const count =
                category === "ALL"
                  ? PINNED_PROJECTS.length
                  : PINNED_PROJECTS.filter((p) => p.category === category).length;
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-[3px] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                    active
                      ? "font-medium text-[var(--pill-ink)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-[3px] bg-[var(--pill-bg)]"
                    />
                  )}
                  <span className="relative z-10">
                    {category} [{String(count).padStart(2, "0")}]
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Featured Dossier: NEXUS v4.0.0 */}
        <AnimatePresence mode="popLayout">
          {featuredProject && (
            <motion.div
              key={featuredProject.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlareHover
                width="100%"
                height="auto"
                borderRadius="6px"
                glareOpacity={theme === "dark" ? 0.14 : 0.08}
                glareSize={26}
                mode="hover"
                rimGlint={false}
                className="block w-full"
              >
                <SpotlightCard withBeam beamDuration={10} className="w-full p-5 sm:p-7 lg:p-8">
                  <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                    {/* Left dossier column */}
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.14em]">
                        <span className="rounded-[3px] bg-[var(--pill-bg)] px-2.5 py-1 font-medium text-[var(--pill-ink)]">
                          {featuredProject.code} {"//"} FLAGSHIP
                        </span>
                        {featuredProject.version && (
                          <span className="rounded-[3px] border border-[var(--rule-strong)] px-2.5 py-1 text-[var(--ink)]">
                            RELEASE {featuredProject.version}
                          </span>
                        )}
                        <span className="text-[var(--subtle)]">{featuredProject.category}</span>
                      </div>

                      <div>
                        <h3 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-[var(--ink)]">
                          {featuredProject.name}
                        </h3>
                        <p className="mt-1 font-mono text-[12px] tracking-[0.06em] text-[var(--muted)]">
                          {featuredProject.tagline}
                        </p>
                      </div>

                      <p className="text-[14.5px] leading-[1.65] text-[var(--muted)]">
                        {featuredProject.description}
                      </p>

                      {/* Interactive Architecture Layer Inspector */}
                      {featuredProject.architecture && (
                        <div className="space-y-3 rounded-[5px] border border-[var(--rule)] bg-[var(--bg)]/75 p-4">
                          <div className="flex flex-wrap gap-1.5">
                            {featuredProject.architecture.map((layer) => {
                              const isSelected = activeLayerObj?.id === layer.id;
                              return (
                                <button
                                  key={layer.id}
                                  type="button"
                                  onClick={() => setNexusLayer(layer.id)}
                                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                                    isSelected
                                      ? "border-[var(--ink)] text-[var(--pill-ink)]"
                                      : "border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                                  }`}
                                >
                                  {isSelected && (
                                    <motion.span
                                      layoutId="nexus-layer-pill"
                                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                      className="absolute inset-0 rounded-[2px] bg-[var(--pill-bg)]"
                                    />
                                  )}
                                  <span className="relative z-10 inline-flex items-center gap-1.5">
                                    {layer.id === "cloud" && <Cpu className="h-3 w-3" />}
                                    {layer.id === "web" && <Globe className="h-3 w-3" />}
                                    {layer.id === "desktop" && <Terminal className="h-3 w-3" />}
                                    {layer.id === "security" && <ShieldCheck className="h-3 w-3" />}
                                    {layer.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <AnimatePresence mode="wait">
                            {activeLayerObj && (
                              <motion.div
                                key={activeLayerObj.id}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                className="space-y-2.5 pt-1"
                              >
                                <div className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink)]">
                                  PATH:{" "}
                                  <span className="text-[var(--muted)]">{activeLayerObj.path}</span>
                                </div>
                                <p className="text-[13.5px] leading-[1.6] text-[var(--muted)]">
                                  {activeLayerObj.summary}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {activeLayerObj.stack.map((tech) => (
                                    <span
                                      key={tech}
                                      className="rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink)]"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {featuredProject.liveUrl && (
                          <Magnet padding={34} magnetStrength={3.5} maxOffset={6}>
                            <a
                              href={featuredProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-[3px] bg-[var(--pill-bg)] px-5 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--pill-ink)] transition-opacity hover:opacity-95"
                            >
                              <span
                                aria-hidden="true"
                                className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[var(--shimmer-ink)] to-transparent"
                              />
                              <Globe className="relative z-10 h-3.5 w-3.5" />
                              <span className="relative z-10">LIVE DEMO</span>
                              <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                          </Magnet>
                        )}

                        <a
                          href={featuredProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--bg)] px-5 font-mono text-[11px] tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>SOURCE CODE</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setInspectedProject(featuredProject)}
                          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--rule)] px-3.5 font-mono text-[10.5px] tracking-[0.12em] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>DOSSIER</span>
                        </button>
                      </div>
                    </div>

                    {/* Right schematic + highlights + language column */}
                    <div className="flex h-full flex-col justify-between gap-5">
                      <NexusSchematic
                        activeLayer={nexusLayer}
                        onSelectLayer={setNexusLayer}
                      />

                      <div className="space-y-2.5 rounded-[5px] border border-[var(--rule)] bg-[var(--bg)]/60 p-4">
                        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                          <Layers className="h-3.5 w-3.5" />
                          <span>VERIFIED ENGINEERING HIGHLIGHTS</span>
                        </div>
                        <ul className="space-y-2 text-[13px] leading-[1.55] text-[var(--muted)]">
                          {featuredProject.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <LanguageBar project={featuredProject} />
                    </div>
                  </div>
                </SpotlightCard>
              </GlareHover>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secondary Pinned Projects Bento Grid */}
        {gridProjects.length > 0 && (
          <AnimeStaggerGrid
            rekey={selectedCategory}
            staggerMs={85}
            y={22}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {gridProjects.map((project, idx) => (
              <div key={project.id} data-anime-item className="h-full">
                <SpotlightCard
                  withBeam
                  beamDuration={8.5}
                  beamDelay={idx * 1.4}
                  className="flex h-full flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                        <span>{project.code}</span>
                        <span className="rounded-[2px] border border-[var(--rule)] px-2 py-0.5 text-[var(--muted)]">
                          {project.category}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                          {project.name}
                        </h3>
                        <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-[13.5px] leading-[1.6] text-[var(--muted)]">
                        {project.description}
                      </p>

                      <ul className="space-y-1.5 border-t border-[var(--rule)] pt-3 text-[12.5px] leading-[1.5] text-[var(--muted)]">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]/70"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[2px] border border-[var(--rule)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <LanguageBar project={project} />

                      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--rule)] pt-3.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-[var(--pill-bg)] px-3.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--pill-ink)] transition-opacity hover:opacity-90"
                          >
                            <Globe className="h-3 w-3" />
                            <span>LIVE</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--bg)] px-3.5 font-mono text-[10px] tracking-[0.12em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                        >
                          <GithubIcon className="h-3 w-3" />
                          <span>GITHUB</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setInspectedProject(project)}
                          aria-label={`Inspect ${project.name} dossier`}
                          className="ml-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--rule)] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </AnimeStaggerGrid>
        )}

        {/* Bottom navigation & telemetry bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5 font-mono text-[11px] tracking-[0.12em]">
          <Link
            href={standalone ? "/" : "/projects"}
            prefetch={false}
            className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            {standalone ? (
              <>
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>BACK TO HOME</span>
              </>
            ) : (
              <>
                <span>STANDALONE PROJECTS PAGE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            )}
          </Link>

          <a
            href="https://github.com/kashifahmed-dev?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink)] transition-opacity hover:opacity-80"
          >
            <span>ALL REPOSITORIES ON GITHUB</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <ProjectDossierModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </section>
  );
}
