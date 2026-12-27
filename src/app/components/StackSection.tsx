"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Box,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Monitor,
  Package,
  Pause,
  Play,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wind,
  Zap,
} from "lucide-react";
import {
  ORBIT_NODES,
  SHIPPED_IN_ITEMS,
  STACK_CATEGORIES,
  STACK_FILTERS,
  type StackLayerId,
  type StackSkill,
} from "@/data/stack";
import { CAPABILITY_MATRIX } from "@/data/portfolio";
import DecryptedText from "@/components/tech/DecryptedText";
import SpotlightCard from "@/components/tech/SpotlightCard";
import ShinyText from "@/components/ShinyText";
import { AnimeStaggerGrid } from "./ScrollReveal";
import { useMonochromeTheme } from "./PortfolioShell";

function StackIcon({
  iconKey,
  className = "h-3.5 w-3.5",
}: {
  iconKey: StackSkill["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "code":
      return <Code2 className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "wind":
      return <Wind className={className} />;
    case "braces":
      return <Braces className={className} />;
    case "server":
      return <Server className={className} />;
    case "radio":
      return <Radio className={className} />;
    case "database":
      return <Database className={className} />;
    case "hard-drive":
      return <HardDrive className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "box":
      return <Box className={className} />;
    case "monitor":
      return <Monitor className={className} />;
    case "package":
      return <Package className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "git":
      return <GitBranch className={className} />;
  }
}

function RuntimeTopology({
  activeFilter,
  activeSkill,
  paused,
  onTogglePause,
  onSelectLayer,
  onHoverSkill,
}: {
  activeFilter: StackLayerId;
  activeSkill: string | null;
  paused: boolean;
  onTogglePause: () => void;
  onSelectLayer: (layer: StackLayerId) => void;
  onHoverSkill: (skill: string | null) => void;
}) {
  const innerNodes = ORBIT_NODES.filter((n) => n.ring === "inner");
  const outerNodes = ORBIT_NODES.filter((n) => n.ring === "outer");

  return (
    <div
      className={`group/orbit relative flex flex-1 flex-col items-center justify-center py-6 ${
        paused ? "orbit-paused" : ""
      }`}
    >
      <div className="relative h-[304px] w-[304px] sm:h-[344px] sm:w-[344px]">
        {/* Subtle radial crosshair guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="absolute h-px w-full bg-[var(--rule)] opacity-60" />
          <span className="absolute h-full w-px bg-[var(--rule)] opacity-60" />
          <span className="h-[156px] w-[156px] rounded-full border border-dashed border-[var(--rule-strong)]/70" />
          <span className="absolute h-[284px] w-[284px] rounded-full border border-dashed border-[var(--rule)] sm:h-[296px] sm:w-[296px]" />
        </div>

        {/* Center pulsing TypeScript core */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--bg)] shadow-[0_0_28px_rgba(255,255,255,0.06)]">
            <span
              aria-hidden="true"
              className="animate-core-pulse absolute -inset-2 rounded-full border border-[var(--ink)]/20"
            />
            <span
              aria-hidden="true"
              className="animate-core-pulse absolute -inset-4 rounded-full border border-[var(--ink)]/10"
              style={{ animationDelay: "1.1s" }}
            />
            <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-[4px] bg-[var(--pill-bg)] font-mono text-[12px] font-bold tracking-[0.06em] text-[var(--pill-ink)]">
              TS
            </span>
          </div>
        </div>

        {/* Inner orbit ring (r = 78px) */}
        <div className="orbit-ring animate-orbit-cw pointer-events-none absolute inset-0 flex items-center justify-center">
          {innerNodes.map((node) => {
            const highlighted =
              activeFilter === "ALL" || activeFilter === node.layer;
            const skillMatch =
              activeSkill &&
              activeSkill.toLowerCase().includes(node.label.toLowerCase());
            return (
              <div
                key={node.id}
                className="absolute"
                style={{
                  transform: `rotate(${node.angleDeg}deg) translateX(78px)`,
                }}
              >
                <div style={{ transform: `rotate(${-node.angleDeg}deg)` }}>
                  <div className="orbit-counter animate-orbit-counter-cw">
                    <button
                      type="button"
                      onClick={() => onSelectLayer(activeFilter === node.layer ? "ALL" : node.layer)}
                      onMouseEnter={() => onHoverSkill(node.label)}
                      onMouseLeave={() => onHoverSkill(null)}
                      aria-label={`Filter stack to ${node.layer} (${node.label})`}
                      className={`pointer-events-auto inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-[3px] border px-2 py-0.5 font-mono text-[9.5px] tracking-[0.06em] backdrop-blur-sm transition-all duration-300 ${
                        skillMatch
                          ? "scale-105 border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                          : highlighted
                            ? "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
                            : "border-[var(--rule)] bg-[var(--bg)]/80 text-[var(--subtle)] opacity-35"
                      }`}
                    >
                      <StackIcon iconKey={node.iconKey} className="h-2.5 w-2.5" />
                      <span>{node.label}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Outer orbit ring (r = 144px, 66px radial clearance from inner ring) */}
        <div className="orbit-ring animate-orbit-ccw pointer-events-none absolute inset-0 flex items-center justify-center">
          {outerNodes.map((node) => {
            const highlighted =
              activeFilter === "ALL" || activeFilter === node.layer;
            const skillMatch =
              activeSkill &&
              activeSkill.toLowerCase().includes(node.label.toLowerCase());
            return (
              <div
                key={node.id}
                className="absolute"
                style={{
                  transform: `rotate(${node.angleDeg}deg) translateX(144px)`,
                }}
              >
                <div style={{ transform: `rotate(${-node.angleDeg}deg)` }}>
                  <div className="orbit-counter animate-orbit-counter-ccw">
                    <button
                      type="button"
                      onClick={() => onSelectLayer(activeFilter === node.layer ? "ALL" : node.layer)}
                      onMouseEnter={() => onHoverSkill(node.label)}
                      onMouseLeave={() => onHoverSkill(null)}
                      aria-label={`Filter stack to ${node.layer} (${node.label})`}
                      className={`pointer-events-auto inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-[3px] border px-2 py-0.5 font-mono text-[9.5px] tracking-[0.06em] backdrop-blur-sm transition-all duration-300 ${
                        skillMatch
                          ? "scale-105 border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                          : highlighted
                            ? "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
                            : "border-[var(--rule)] bg-[var(--bg)]/80 text-[var(--subtle)] opacity-35"
                      }`}
                    >
                      <StackIcon iconKey={node.iconKey} className="h-2.5 w-2.5" />
                      <span>{node.label}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status readout + accessible pause/play toggle */}
      <div className="mt-3 flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
          <span>
            {activeSkill
              ? `FOCUS // ${activeSkill.toUpperCase()}`
              : activeFilter === "ALL"
                ? "CLICK NODE TO FILTER"
                : `LAYER // ${activeFilter}`}
          </span>
        </span>
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? "Resume orbit animation" : "Pause orbit animation"}
          className="inline-flex h-6 cursor-pointer items-center gap-1 rounded-[2px] border border-[var(--rule)] px-2 text-[9px] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
        >
          {paused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
          <span>{paused ? "PLAY" : "PAUSE"}</span>
        </button>
      </div>
    </div>
  );
}

export default function StackSection() {
  const [activeFilter, setActiveFilter] = useState<StackLayerId>("ALL");
  const [viewMode, setViewMode] = useState<"topology" | "matrix">("topology");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const { theme } = useMonochromeTheme();

  return (
    <section
      id="stack"
      className="relative w-full scroll-mt-[72px] overflow-hidden border-t border-[var(--rule)] bg-[var(--surface)]/35 px-4 py-16 sm:px-8 lg:px-10 lg:py-20"
    >

      <div className="relative z-10 mx-auto max-w-[1280px] space-y-8 px-2 py-2 sm:px-4">
        {/* Header & interactive filter tabs */}
        <div className="flex flex-col gap-6 border-b border-[var(--rule)] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">[</span>
              <DecryptedText text="03 // STACK MATRIX" className="relative z-10" />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">]</span>
            </div>

            <h2 className="text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <ShinyText
                text="Systems Stack."
                color={theme === "dark" ? "#d9d8d3" : "#1c1c1e"}
                shineColor={theme === "dark" ? "#ffffff" : "#000000"}
                speed={3.4}
                delay={1.0}
                shineWidth={35}
              />
            </h2>

            <p className="max-w-[640px] text-[15px] leading-[1.62] text-[var(--muted)]">
              Verified technologies shipped across Nexus, College Wise, Custom Homepage, and lightweight desktop tooling. Filter by layer or click any orbiting runtime node to inspect connections from browser UI to Windows agent.
            </p>
          </div>

          {/* Controls: View Toggle + Layer Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Stack view mode"
              className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--rule-strong)] bg-[var(--bg)] p-1"
            >
              {(["topology", "matrix"] as const).map((mode) => {
                const active = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`cursor-pointer rounded-[3px] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "bg-[var(--pill-bg)] font-medium text-[var(--pill-ink)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {mode === "topology" ? "BENTO" : "MATRIX"}
                  </button>
                );
              })}
            </div>

            {viewMode === "topology" && (
              <div
                role="tablist"
                aria-label="Filter stack layers"
                className="inline-flex flex-wrap items-center gap-1 rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)] p-1"
              >
                {STACK_FILTERS.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(filter)}
                      className={`relative cursor-pointer rounded-[3px] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                        active
                          ? "font-medium text-[var(--pill-ink)]"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="stack-filter-pill"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-[3px] bg-[var(--pill-bg)]"
                        />
                      )}
                      <span className="relative z-10">{filter}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {viewMode === "matrix" ? (
          <div className="overflow-x-auto rounded-[5px] border border-[var(--rule-strong)] bg-[var(--bg)]/85">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Engineering capability matrix mapping domains to shipped technologies and repository evidence.
              </caption>
              <thead>
                <tr className="border-b border-[var(--rule-strong)] bg-[var(--surface)] font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--subtle)]">
                  <th scope="col" className="px-5 py-3.5 font-medium">Domain</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Technologies</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Verified Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rule)] text-[13.5px]">
                {CAPABILITY_MATRIX.map((row) => (
                  <tr key={row.area} className="transition-colors duration-200 hover:bg-[var(--surface)]/70">
                    <th scope="row" className="px-5 py-4 align-top font-medium text-[var(--ink)]">
                      {row.area}
                    </th>
                    <td className="px-5 py-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {row.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 align-top text-[13px] leading-[1.55] text-[var(--muted)]">
                      {row.evidence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
        /* Balanced 12-column Bento Grid (5 cols topology + 7 cols 2x2 skill cards) */
        <AnimeStaggerGrid
          staggerMs={80}
          y={20}
          className="grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          {/* Left Anchor Cell: Live Runtime Topology */}
          <div data-anime-item className="lg:col-span-5">
            <SpotlightCard
              withBeam
              beamDuration={12}
              className="flex h-full flex-col justify-between p-5 sm:p-6"
            >
              <div className="space-y-1">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                  [ TOPOLOGY // RUNTIME ]
                </p>
                <h3 className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[var(--ink)]">
                  LIVE RUNTIME TOPOLOGY
                </h3>
              </div>

              <RuntimeTopology
                activeFilter={activeFilter}
                activeSkill={activeSkill}
                paused={orbitPaused}
                onTogglePause={() => setOrbitPaused((v) => !v)}
                onSelectLayer={setActiveFilter}
                onHoverSkill={setActiveSkill}
              />

              <div className="flex items-center justify-between border-t border-[var(--rule)] pt-3 font-mono text-[10px] tracking-[0.1em] text-[var(--subtle)]">
                <span>CORE: TYPESCRIPT</span>
                <span>06 NODES</span>
              </div>
            </SpotlightCard>
          </div>

          {/* 4 Balanced Layer Cards in 2x2 grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {STACK_CATEGORIES.map((category) => {
            const isDimmed =
              activeFilter !== "ALL" && activeFilter !== category.id;
            const isFocused = activeFilter === category.id;
            return (
              <div key={category.id} data-anime-item>
                <SpotlightCard
                  withBeam={isFocused}
                  beamDuration={8}
                  className={`flex h-full flex-col justify-between p-5 transition-all duration-300 sm:p-6 ${
                    isDimmed
                      ? "opacity-40 grayscale"
                      : isFocused
                        ? "border-[var(--ink)]/60 opacity-100"
                        : "opacity-100"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[var(--ink)]">
                        {category.title}
                      </h3>
                      <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--subtle)]">
                        {category.code}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => {
                        const pillHovered =
                          activeSkill !== null &&
                          skill.name.toLowerCase().includes(activeSkill.toLowerCase());
                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onMouseEnter={() => setActiveSkill(skill.name)}
                            onMouseLeave={() => setActiveSkill(null)}
                            onFocus={() => setActiveSkill(skill.name)}
                            onBlur={() => setActiveSkill(null)}
                            title={`Used in: ${skill.usedIn}`}
                            className={`inline-flex cursor-default items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-all duration-200 hover:-translate-y-0.5 ${
                              pillHovered
                                ? "border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                                : "border-[var(--rule-strong)] bg-[var(--bg)]/80 text-[var(--ink)] hover:border-[var(--ink)]/60"
                            }`}
                          >
                            <StackIcon
                              iconKey={skill.iconKey}
                              className="h-3.5 w-3.5 opacity-85"
                            />
                            <span>{skill.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className="mt-5 border-t border-[var(--rule)] pt-3 text-[12px] leading-[1.45] text-[var(--muted)]">
                    {category.subtitle}
                  </p>
                </SpotlightCard>
              </div>
            );
          })}
          </div>
        </AnimeStaggerGrid>
        )}

        {/* Bottom looping SHIPPED IN marquee ticker with accessible Pause/Play */}
        <div className="flex items-center gap-4 overflow-hidden rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)]/80 px-4 py-3">
          <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
            [ SHIPPED IN ]
          </span>
          <div className="group/marquee relative flex-1 overflow-hidden">
            <div
              className={`animate-marquee-x flex w-max items-center gap-8 font-mono text-[11px] tracking-[0.06em] group-hover/marquee:[animation-play-state:paused] ${
                marqueePaused ? "marquee-paused" : ""
              }`}
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8">
                  {SHIPPED_IN_ITEMS.map((item) => (
                    <a
                      key={`${dup}-${item.repo}`}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                    >
                      <span className="text-[var(--ink)]">{item.repo}</span>
                      <span className="text-[var(--subtle)]">({item.meta})</span>
                      <span aria-hidden="true" className="ml-4 text-[var(--rule-strong)]">
                        ·
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused((v) => !v)}
            aria-label={marqueePaused ? "Resume shipped-in ticker" : "Pause shipped-in ticker"}
            className="inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[var(--rule)] px-2 font-mono text-[9.5px] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            {marqueePaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
        </div>
      </div>
    </section>
  );
}
