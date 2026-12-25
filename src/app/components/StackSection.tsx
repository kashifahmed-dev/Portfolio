"use client";

import { useEffect, useRef, useState } from "react";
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
import BorderBeam from "@/components/tech/BorderBeam";
import DecryptedText from "@/components/tech/DecryptedText";
import SpotlightCard from "@/components/tech/SpotlightCard";
import DotGrid from "@/components/DotGrid";
import ShinyText from "@/components/ShinyText";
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
}: {
  activeFilter: StackLayerId;
  activeSkill: string | null;
}) {
  const innerNodes = ORBIT_NODES.filter((n) => n.ring === "inner");
  const outerNodes = ORBIT_NODES.filter((n) => n.ring === "outer");

  return (
    <div className="group/orbit relative flex flex-1 flex-col items-center justify-center py-6">
      <div className="relative h-[280px] w-[280px] sm:h-[310px] sm:w-[310px]">
        {/* Subtle radial crosshair guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="absolute h-px w-full bg-[var(--rule)] opacity-60" />
          <span className="absolute h-full w-px bg-[var(--rule)] opacity-60" />
          <span className="h-[190px] w-[190px] rounded-full border border-dashed border-[var(--rule-strong)]/70" />
          <span className="absolute h-[270px] w-[270px] rounded-full border border-dashed border-[var(--rule)] sm:h-[296px] sm:w-[296px]" />
        </div>

        {/* Center pulsing TypeScript core */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--bg)] shadow-[0_0_28px_rgba(255,255,255,0.06)]">
            <span
              aria-hidden="true"
              className="animate-core-pulse absolute -inset-2.5 rounded-full border border-[var(--ink)]/20"
            />
            <span
              aria-hidden="true"
              className="animate-core-pulse absolute -inset-5 rounded-full border border-[var(--ink)]/10"
              style={{ animationDelay: "1.1s" }}
            />
            <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-[4px] bg-[var(--pill-bg)] font-mono text-[13px] font-bold tracking-[0.06em] text-[var(--pill-ink)]">
              TS
            </span>
          </div>
        </div>

        {/* Inner orbit ring */}
        <div className="orbit-ring animate-orbit-cw absolute inset-0 flex items-center justify-center">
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
                  transform: `rotate(${node.angleDeg}deg) translateX(95px)`,
                }}
              >
                <div
                  style={{ transform: `rotate(${-node.angleDeg}deg)` }}
                >
                  <div className="orbit-counter animate-orbit-counter-cw">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] backdrop-blur-sm transition-all duration-300 ${
                        skillMatch
                          ? "scale-110 border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                          : highlighted
                            ? "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)]"
                            : "border-[var(--rule)] bg-[var(--bg)]/80 text-[var(--subtle)] opacity-35"
                      }`}
                    >
                      <StackIcon iconKey={node.iconKey} className="h-3 w-3" />
                      <span>{node.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Outer orbit ring */}
        <div className="orbit-ring animate-orbit-ccw absolute inset-0 flex items-center justify-center">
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
                  transform: `rotate(${node.angleDeg}deg) translateX(136px)`,
                }}
              >
                <div
                  style={{ transform: `rotate(${-node.angleDeg}deg)` }}
                >
                  <div className="orbit-counter animate-orbit-counter-ccw">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] backdrop-blur-sm transition-all duration-300 ${
                        skillMatch
                          ? "scale-110 border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                          : highlighted
                            ? "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)]"
                            : "border-[var(--rule)] bg-[var(--bg)]/80 text-[var(--subtle)] opacity-35"
                      }`}
                    >
                      <StackIcon iconKey={node.iconKey} className="h-3 w-3" />
                      <span>{node.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle status readout */}
      <div className="mt-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--ink)]" />
        <span>
          {activeSkill
            ? `FOCUS // ${activeSkill.toUpperCase()}`
            : activeFilter === "ALL"
              ? "HOVER RING TO PAUSE"
              : `LAYER // ${activeFilter}`}
        </span>
      </div>
    </div>
  );
}

export default function StackSection() {
  const [activeFilter, setActiveFilter] = useState<StackLayerId>("ALL");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const { theme } = useMonochromeTheme();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealCls = (delayMs: number) => ({
    transitionDelay: visible ? `${delayMs}ms` : "0ms",
  });

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative scroll-mt-[72px] w-full overflow-hidden border-t border-[var(--rule)] px-4 py-14 sm:px-8 lg:px-10"
    >
      {/* React Bits interactive WebGL2 DotGrid background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <DotGrid
          dotSize={2.6}
          gap={30}
          shape="circle"
          baseColor={theme === "dark" ? "#2d2d33" : "#d0cec7"}
          activeColor={theme === "dark" ? "#f4f3ef" : "#0a0a0a"}
          proximity={160}
          strength={0.65}
          glow={0.4}
          fade={0.35}
          opacity={0.68}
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

      <div className="relative z-10 mx-auto max-w-[1280px] space-y-8 px-2 py-2 sm:px-4">
        {/* Header & interactive filter tabs */}
        <div
          className={`flex flex-col gap-6 border-b border-[var(--rule)] pb-7 transition-all duration-700 ease-out lg:flex-row lg:items-end lg:justify-between ${
            visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <div className="space-y-3">
            <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
              <BorderBeam duration={9} />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">
                [
              </span>
              <DecryptedText
                text="02 // STACK MATRIX"
                className="relative z-10"
              />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">
                ]
              </span>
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
              Verified technologies shipped across Nexus, College Wise, Custom Homepage, and lightweight desktop tooling. Filter by layer or hover the orbital runtime topology to inspect how each tool connects from browser UI to Windows agent.
            </p>
          </div>

          {/* Filter tabs */}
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
                  className={`cursor-pointer rounded-[3px] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-all duration-200 ${
                    active
                      ? "bg-[var(--pill-bg)] font-medium text-[var(--pill-ink)]"
                      : "text-[var(--muted)] hover:bg-[var(--bg)]/60 hover:text-[var(--ink)]"
                  }`}
                >
                  {active ? `[ ${filter} ]` : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 3-column Bento Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {/* Left Anchor Cell: Live Runtime Topology (spans 2 rows) */}
          <div
            style={revealCls(80)}
            className={`transition-all duration-700 ease-out lg:row-span-2 ${
              visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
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
              />

              <div className="flex items-center justify-between border-t border-[var(--rule)] pt-3 font-mono text-[10px] tracking-[0.1em] text-[var(--subtle)]">
                <span>CORE: TYPESCRIPT</span>
                <span>06 NODES</span>
              </div>
            </SpotlightCard>
          </div>

          {/* 4 Balanced Layer Cards in 2x2 grid */}
          {STACK_CATEGORIES.map((category, idx) => {
            const isDimmed =
              activeFilter !== "ALL" && activeFilter !== category.id;
            const isFocused = activeFilter === category.id;
            return (
              <div
                key={category.id}
                style={revealCls(160 + idx * 80)}
                className={`transition-all duration-700 ease-out ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <SpotlightCard
                  withBeam={isFocused}
                  beamDuration={8}
                  className={`flex h-full flex-col justify-between p-5 sm:p-6 transition-all duration-300 ${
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
                        const pillHovered = activeSkill === skill.name;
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

        {/* Bottom looping SHIPPED IN marquee ticker */}
        <div
          style={revealCls(440)}
          className={`flex items-center gap-4 overflow-hidden rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)]/80 px-4 py-3 transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
            [ SHIPPED IN ]
          </span>
          <div className="group/marquee relative flex-1 overflow-hidden">
            <div className="animate-marquee-x flex w-max items-center gap-8 font-mono text-[11px] tracking-[0.06em] group-hover/marquee:[animation-play-state:paused]">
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
        </div>
      </div>
    </section>
  );
}
