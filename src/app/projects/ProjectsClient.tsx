"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Cpu, Globe, Layers, ShieldCheck, Terminal } from "lucide-react";

function Github({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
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
import { useMonochromeTheme } from "@/app/components/PortfolioShell";

function LanguageBar({ project }: { project: PinnedProject }) {
  return (
    <div className="space-y-2">
      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--rule)]">
        {project.languages.map((lang) => (
          <div
            key={lang.name}
            style={{ width: `${lang.percent}%`, backgroundColor: lang.shade }}
            title={`${lang.name}: ${lang.percent}%`}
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

function NexusSchematic({ activeLayer }: { activeLayer: string }) {
  const isCloud = activeLayer === "cloud" || activeLayer === "security";
  const isWeb = activeLayer === "web" || activeLayer === "security";
  const isDesktop = activeLayer === "desktop";

  return (
    <div className="relative flex flex-col justify-between rounded-[5px] border border-[var(--rule)] bg-[var(--bg)]/85 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
        <span>ARCHITECTURE // TOPOLOGY</span>
        <span>WS_BRIDGE_LIVE</span>
      </div>

      <svg
        viewBox="0 0 420 184"
        fill="none"
        className="w-full"
        role="img"
        aria-label="Nexus 3-tier system architecture schematic"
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
          strokeWidth="1.8"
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
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="10 32"
          style={{ animationDelay: "1.1s" }}
          className="animate-beam-pulse"
        />

        {/* Node 1: Clients / Web UI */}
        <rect
          x="10"
          y="22"
          width="110"
          height="80"
          rx="4"
          fill="var(--surface)"
          stroke={isWeb ? "var(--ink)" : "var(--rule-strong)"}
          strokeWidth={isWeb ? "1.6" : "1"}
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

        {/* Node 2: Cloud Relay */}
        <rect
          x="156"
          y="22"
          width="108"
          height="80"
          rx="4"
          fill="var(--surface)"
          stroke={isCloud ? "var(--ink)" : "var(--rule-strong)"}
          strokeWidth={isCloud ? "1.6" : "1"}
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

        {/* Node 3: Local Windows Companion */}
        <rect
          x="300"
          y="22"
          width="110"
          height="80"
          rx="4"
          fill="var(--surface)"
          stroke={isDesktop ? "var(--ink)" : "var(--rule-strong)"}
          strokeWidth={isDesktop ? "1.6" : "1"}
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

        {/* Bottom Data & Security Bus */}
        <rect
          x="76"
          y="132"
          width="268"
          height="38"
          rx="4"
          fill="var(--surface)"
          stroke={activeLayer === "security" ? "var(--ink)" : "var(--rule)"}
          strokeWidth={activeLayer === "security" ? "1.4" : "1"}
        />
        <text x="210" y="155" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontFamily="monospace">
          NEON POSTGRES · UPSTASH REDIS · SUDO PIN · LOCAL STORAGE
        </text>
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-3 font-mono text-[10px] tracking-[0.1em] text-[var(--subtle)]">
        <span>GROQ + GEMINI + MCP</span>
        <span>OFFLINE IMAGE VAULT</span>
      </div>
    </div>
  );
}

export default function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("ALL");
  const [nexusLayer, setNexusLayer] = useState<string>("cloud");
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

  return (
    <section id="projects" className="relative scroll-mt-[72px] min-h-[calc(100dvh-72px)] w-full overflow-hidden border-t border-[var(--rule)] px-4 py-12 sm:px-8 lg:px-10">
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
                text="PINNED GITHUB REPOSITORIES // 04 VERIFIED BUILDS"
                className="relative z-10"
              />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
            </div>

            <h2 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <ShinyText
                text="Selected Systems & Builds."
                color={theme === "dark" ? "#d9d8d3" : "#1c1c1e"}
                shineColor={theme === "dark" ? "#ffffff" : "#000000"}
                speed={3.6}
                delay={1.2}
                shineWidth={35}
              />
            </h2>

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
              —spanning autonomous Windows AI agents, Next.js web platforms, and zero-framework desktop UI environments. Every build below is publicly inspectable, with real architecture notes, verified language splits, and live deployments.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
              <span>04 // PINNED REPOSITORIES</span>
              <span aria-hidden="true">·</span>
              <span>03-TIER FLAGSHIP ARCHITECTURE</span>
              <span aria-hidden="true">·</span>
              <span>OPEN SOURCE ON GITHUB</span>
            </div>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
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
                  className={`cursor-pointer rounded-[3px] border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                    active
                      ? "border-[var(--ink)] bg-[var(--pill-bg)] font-medium text-[var(--pill-ink)]"
                      : "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--ink)]/50 hover:text-[var(--ink)]"
                  }`}
                >
                  {category} [{String(count).padStart(2, "0")}]
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Featured Dossier: NEXUS v4.0.0 */}
        {featuredProject && (
          <SpotlightCard withBeam beamDuration={10} className="p-5 sm:p-7 lg:p-8">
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
                  <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] text-[var(--ink)]">
                    {featuredProject.name}
                  </h2>
                  <p className="mt-1 font-mono text-[12px] tracking-[0.06em] text-[var(--muted)]">
                    {featuredProject.tagline}
                  </p>
                </div>

                <p className="text-[14.5px] leading-[1.65] text-[var(--muted)]">
                  {featuredProject.description}
                </p>

                {/* Interactive Architecture Layer Inspector */}
                {featuredProject.architecture && (
                  <div className="space-y-3 rounded-[5px] border border-[var(--rule)] bg-[var(--bg)]/70 p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredProject.architecture.map((layer) => {
                        const isSelected = activeLayerObj?.id === layer.id;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            onClick={() => setNexusLayer(layer.id)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                              isSelected
                                ? "border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                                : "border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                            }`}
                          >
                            {layer.id === "cloud" && <Cpu className="h-3 w-3" />}
                            {layer.id === "web" && <Globe className="h-3 w-3" />}
                            {layer.id === "desktop" && <Terminal className="h-3 w-3" />}
                            {layer.id === "security" && <ShieldCheck className="h-3 w-3" />}
                            {layer.label}
                          </button>
                        );
                      })}
                    </div>

                    {activeLayerObj && (
                      <div className="space-y-2.5 pt-1">
                        <div className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink)]">
                          PATH: <span className="text-[var(--muted)]">{activeLayerObj.path}</span>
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
                      </div>
                    )}
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-[3px] bg-[var(--pill-bg)] px-5 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--pill-ink)] transition-opacity hover:opacity-95"
                    >
                      <span
                        aria-hidden="true"
                        className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-black/20 to-transparent"
                      />
                      <Globe className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">LIVE DEMO</span>
                      <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}

                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--bg)] px-5 font-mono text-[11px] tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>SOURCE CODE</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right schematic + highlights + language column */}
              <div className="flex h-full flex-col justify-between gap-5">
                <NexusSchematic activeLayer={nexusLayer} />

                <div className="space-y-2.5 rounded-[5px] border border-[var(--rule)] bg-[var(--bg)]/60 p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>VERIFIED ENGINEERING HIGHLIGHTS</span>
                  </div>
                  <ul className="space-y-2 text-[13px] leading-[1.55] text-[var(--muted)]">
                    {featuredProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <LanguageBar project={featuredProject} />
              </div>
            </div>
          </SpotlightCard>
        )}

        {/* Secondary Pinned Projects Bento Grid */}
        {gridProjects.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {gridProjects.map((project, idx) => (
              <SpotlightCard
                key={project.id}
                withBeam
                beamDuration={8.5}
                beamDelay={idx * 1.4}
                className="flex flex-col p-5 sm:p-6"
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
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]/70" />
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

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--rule)] pt-3.5">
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
                        <Github className="h-3 w-3" />
                        <span>GITHUB</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}

        {/* Bottom navigation & telemetry bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5 font-mono text-[11px] tracking-[0.12em]">
          <Link
            href="/#hero"
            className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO HERO</span>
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
    </section>
  );
}
