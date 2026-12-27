"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { SITE_LINKS } from "@/data/portfolio";
import GravityLetters from "@/components/GravityLetters";
import BorderBeam from "@/components/tech/BorderBeam";
import DecryptedText from "@/components/tech/DecryptedText";
import ShinyText from "@/components/ShinyText";
import Magnet from "@/components/Magnet";
import RotatingText from "@/components/RotatingText";
import HeroBackdrop from "@/components/tech/HeroBackdrop";
import GrainPortrait from "./GrainPortrait";
import ISTClock from "./ISTClock";
import { useMonochromeTheme } from "./PortfolioShell";

interface TechNode {
  id: string;
  label: string;
  code: string;
  side: "left" | "right";
  floatDelay: string;
  beamDelay: number;
  icon: ReactNode;
}

function TechIcon({ name }: { name: string }) {
  switch (name) {
    case "TS":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 10.5H12.5M9.75 10.5V17.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path
            d="M17.4 11.7C16.9 10.9 16.1 10.5 15.1 10.5C13.8 10.5 13 11.2 13 12.2C13 13.3 13.8 13.7 15.2 14.1C16.7 14.5 17.6 15 17.6 16.2C17.6 17.3 16.6 18 15.2 18C13.9 18 13 17.5 12.5 16.6"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case "React":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke="currentColor" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );
    case "JS":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 10.5V16C10.5 17.3 9.7 18 8.5 18C7.6 18 7 17.6 6.7 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path
            d="M17.4 11.7C16.9 10.9 16.1 10.5 15.1 10.5C13.8 10.5 13 11.2 13 12.2C13 13.3 13.8 13.7 15.2 14.1C16.7 14.5 17.6 15 17.6 16.2C17.6 17.3 16.6 18 15.2 18C13.9 18 13 17.5 12.5 16.6"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.55" />
          <path d="M8.4 16.2V8.2L16.6 18.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.8 8.2V13.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "C#":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" strokeWidth="1.55" />
          <path d="M11.6 9.4C10.9 8.7 10 8.4 9.1 8.4C7.3 8.4 6.2 9.8 6.2 12C6.2 14.2 7.3 15.6 9.1 15.6C10.1 15.6 10.9 15.2 11.6 14.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
          <path d="M14.3 9.5L13.5 14.5M17 9.5L16.2 14.5M12.7 11H17.8M12.3 13.1H17.4" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case "Python":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3C8.5 3 8.7 4.7 8.7 4.7V7H12.3V7.9H7C7 7.9 4.2 7.6 4.2 11.5C4.2 15.3 6.7 15.1 6.7 15.1H8.2V13.2C8.2 13.2 8.1 10.9 10.5 10.9H13.8C13.8 10.9 15.7 10.9 15.7 9V5.2C15.7 5.2 16 3 12 3Z" stroke="currentColor" strokeWidth="1.45" />
          <path d="M12 21C15.5 21 15.3 19.3 15.3 19.3V17H11.7V16.1H17C17 16.1 19.8 16.4 19.8 12.5C19.8 8.7 17.3 8.9 17.3 8.9H15.8V10.8C15.8 10.8 15.9 13.1 13.5 13.1H10.2C10.2 13.1 8.3 13.1 8.3 15V18.8C8.3 18.8 8 21 12 21Z" stroke="currentColor" strokeWidth="1.45" />
          <circle cx="10.2" cy="5.4" r="0.85" fill="currentColor" />
          <circle cx="13.8" cy="18.6" r="0.85" fill="currentColor" />
        </svg>
      );
    case "Electron":
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="4.4" transform="rotate(32 12 12)" stroke="currentColor" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9" ry="4.4" transform="rotate(-32 12 12)" stroke="currentColor" strokeWidth="1.45" />
          <circle cx="18.6" cy="7.9" r="1.5" fill="currentColor" />
          <circle cx="5.4" cy="16.1" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.55" />
          <rect x="9.8" y="9.8" width="4.4" height="4.4" fill="currentColor" />
          <path d="M9.2 2.8V6M14.8 2.8V6M9.2 18V21.2M14.8 18V21.2M2.8 9.2H6M2.8 14.8H6M18 9.2H21.2M18 14.8H21.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

const TECH_NODES: TechNode[] = [
  { id: "ts", label: "TS", code: "NODE_01", side: "left", floatDelay: "0s", beamDelay: 0, icon: <TechIcon name="TS" /> },
  { id: "react", label: "React", code: "NODE_02", side: "left", floatDelay: "0.7s", beamDelay: 1.5, icon: <TechIcon name="React" /> },
  { id: "js", label: "JS", code: "NODE_03", side: "left", floatDelay: "1.4s", beamDelay: 3.0, icon: <TechIcon name="JS" /> },
  { id: "nextjs", label: "Next.js", code: "NODE_04", side: "left", floatDelay: "2.1s", beamDelay: 4.5, icon: <TechIcon name="Next.js" /> },
  { id: "csharp", label: "C#", code: "NODE_05", side: "right", floatDelay: "0.35s", beamDelay: 0.75, icon: <TechIcon name="C#" /> },
  { id: "python", label: "Python", code: "NODE_06", side: "right", floatDelay: "1.05s", beamDelay: 2.25, icon: <TechIcon name="Python" /> },
  { id: "electron", label: "Electron", code: "NODE_07", side: "right", floatDelay: "1.75s", beamDelay: 3.75, icon: <TechIcon name="Electron" /> },
  { id: "mcp", label: "MCP", code: "NODE_08", side: "right", floatDelay: "2.45s", beamDelay: 5.25, icon: <TechIcon name="MCP" /> },
];

export default function HeroSection() {
  const { theme } = useMonochromeTheme();
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [viewportSize, setViewportSize] = useState({ w: 1920, h: 1080 });
  const [activeNode, setActiveNode] = useState<string | null>(null);

  useEffect(() => {
    const updateSize = () => {
      setViewportSize({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.max(0, Math.round(e.clientX - rect.left)),
      y: Math.max(0, Math.round(e.clientY - rect.top)),
    });
  };

  const leftNodes = TECH_NODES.filter((n) => n.side === "left");
  const rightNodes = TECH_NODES.filter((n) => n.side === "right");
  const gravityColors: [string, string] =
    theme === "dark" ? ["#F4F3EF", "#A6A59F"] : ["#0A0A0A", "#62615C"];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100dvh-72px)] w-full flex-col justify-between overflow-hidden px-4 py-3.5 sm:px-8 sm:py-4 lg:px-10"
    >
      {/* Interactive DotGrid + Rotating Radar Rings + AnimatedBeam Leader Pulses */}
      <HeroBackdrop activeNode={activeNode} />

      {/* Architectural drafting frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-10 border border-[var(--rule)] sm:inset-5"
      >
        <span className="absolute -left-[5px] -top-[8px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        <span className="absolute -right-[5px] -top-[8px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        <span className="absolute -bottom-[8px] -left-[5px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        <span className="absolute -bottom-[8px] -right-[5px] font-mono text-[12px] text-[var(--subtle)]">+</span>
      </div>

      {/* Top telemetry row */}
      <div className="relative z-20 flex items-center justify-between px-3 pt-2 sm:px-5">
        <span
          aria-hidden="true"
          className="hidden font-mono text-[10px] tracking-[0.12em] tabular-nums text-[var(--subtle)] sm:inline"
        >
          X:{String(coords.x).padStart(3, "0")} {"//"} Y:{String(coords.y).padStart(3, "0")}
        </span>

        {/* Auto-animated DecryptedText badge with monochrome BorderBeam */}
        <div className="relative mx-auto inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-4 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
          <BorderBeam duration={8} />
          <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
          <DecryptedText
            text="KASHIF AHMEAD — FULL-STACK & SYSTEMS DEVELOPER"
            className="relative z-10"
          />
          <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
        </div>

        <span className="hidden w-[116px] text-right font-mono text-[10px] tracking-[0.12em] text-[var(--subtle)] sm:inline">
          HERO_01
        </span>
      </div>

      {/* Main center stage + larger auto-animated side tech nodes */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-[1360px] flex-col items-center justify-center py-1 sm:py-2">
        {/* Left desktop tech nodes */}
        <div
          id="stack-nodes"
          className="pointer-events-auto absolute inset-y-0 left-2 hidden w-[235px] flex-col justify-center gap-10 lg:flex xl:left-6"
        >
          {leftNodes.map((node) => {
            const isActive = activeNode === node.id;
            return (
              <div
                key={node.id}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                style={
                  {
                    "--float-duration": "5.4s",
                    "--float-delay": node.floatDelay,
                  } as CSSProperties
                }
                className="animate-node-float group flex cursor-default items-center justify-end gap-4"
              >
                <div className="text-right">
                  <div className="font-mono text-[12px] font-medium tracking-[0.1em] text-[var(--ink)]">
                    [ {node.label} ]
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-[var(--subtle)]">
                    {node.code}
                  </div>
                </div>
                <div
                  data-tech-node={node.id}
                  data-tech-side="left"
                  className={`relative flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-[6px] border bg-[var(--surface)] transition-transform duration-300 group-hover:scale-105 ${
                    isActive ? "border-[var(--ink)]" : "border-[var(--rule-strong)]"
                  }`}
                >
                  <BorderBeam duration={6.4} delay={node.beamDelay} />
                  <span className="relative z-10 text-[var(--ink)]">{node.icon}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right desktop tech nodes */}
        <div className="pointer-events-auto absolute inset-y-0 right-2 hidden w-[235px] flex-col justify-center gap-10 lg:flex xl:right-6">
          {rightNodes.map((node) => {
            const isActive = activeNode === node.id;
            return (
              <div
                key={node.id}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                style={
                  {
                    "--float-duration": "5.4s",
                    "--float-delay": node.floatDelay,
                  } as CSSProperties
                }
                className="animate-node-float group flex cursor-default items-center justify-start gap-4"
              >
                <div
                  data-tech-node={node.id}
                  data-tech-side="right"
                  className={`relative flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-[6px] border bg-[var(--surface)] transition-transform duration-300 group-hover:scale-105 ${
                    isActive ? "border-[var(--ink)]" : "border-[var(--rule-strong)]"
                  }`}
                >
                  <BorderBeam duration={6.4} delay={node.beamDelay} />
                  <span className="relative z-10 text-[var(--ink)]">{node.icon}</span>
                </div>
                <div className="text-left">
                  <div className="font-mono text-[12px] font-medium tracking-[0.1em] text-[var(--ink)]">
                    [ {node.label} ]
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-[var(--subtle)]">
                    {node.code}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered Organic Grain-Compiled Portrait + Overlapping Gravity Headline */}
        <div className="relative flex w-full max-w-[740px] flex-col items-center text-center">
          <div className="-mb-10 overflow-visible sm:-mb-14 lg:-mb-16">
            <GrainPortrait />
          </div>

          <div className="reveal-blur relative z-20 flex flex-col items-center px-2">
            <h1 className="sr-only">Reliable software, engineered to ship.</h1>
            <div className="w-full max-w-[680px]" aria-hidden="true">
              <GravityLetters
                lines={["Reliable software,", "engineered to ship."]}
                colors={gravityColors}
                grain="dot"
                grainSize={2.15}
                gravity={0.42}
                cut
                clickToCollapse
                assembleOnLoad
                className="mx-auto text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em]"
              />
            </div>

            <p className="mt-4 max-w-[560px] text-[15px] leading-[1.62] text-[var(--muted)] sm:text-[16px]">
              <strong className="font-medium text-[var(--ink)]">
                Kashif Ahmead — Full-Stack &amp; Systems Developer
              </strong>{" "}
              based in Dehradun, building{" "}
              <ShinyText
                text="production web apps, Windows AI agents, and real-time relays."
                color={theme === "dark" ? "#a6a59f" : "#55544f"}
                shineColor={theme === "dark" ? "#ffffff" : "#0a0a0a"}
                speed={3.2}
                delay={0.6}
                className="font-medium"
              />
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 font-mono text-[10.5px] tracking-[0.12em] text-[var(--subtle)]">
              <span>FOCUS //</span>
              <RotatingText
                texts={[
                  "TYPESCRIPT & NEXT.JS 16",
                  "WINDOWS C# .NET 10 AGENTS",
                  "MCP TOOL PROTOCOLS",
                  "LOW-LATENCY WS RELAYS",
                ]}
                effect="blur"
                rotationInterval={2800}
                pauseOnHover
                mainClassName="font-medium text-[var(--ink)]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]">
              <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--surface)]/80 px-2.5 py-1">01 // WEB SYSTEMS</span>
              <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--surface)]/80 px-2.5 py-1">02 // DESKTOP AGENTS</span>
              <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--surface)]/80 px-2.5 py-1">03 // MCP &amp; REAL-TIME</span>
            </div>

            {/* Primary Magnetic ShimmerButton & Secondary BorderBeam CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Magnet padding={48} magnetStrength={3} maxOffset={8}>
                <Link
                  href="#projects"
                  className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-[3px] bg-[var(--pill-bg)] px-6 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--pill-ink)] transition-opacity hover:opacity-95"
                >
                  <span
                    aria-hidden="true"
                    className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[var(--shimmer-ink)] to-transparent"
                  />
                  <span className="relative z-10">EXPLORE SYSTEMS</span>
                  <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Magnet>

              <Magnet padding={48} magnetStrength={3} maxOffset={8}>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB ↗"
                  className="relative inline-flex h-11 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-6 font-mono text-[11px] tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <BorderBeam duration={5.2} delay={1} />
                  <span className="relative z-10">GITHUB</span>
                </a>
              </Magnet>

              <Magnet padding={48} magnetStrength={3} maxOffset={8}>
                {SITE_LINKS.resumeUrl ? (
                  <a
                    href={SITE_LINKS.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="RESUME ↗"
                    className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-5 font-mono text-[11px] tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                  >
                    <BorderBeam duration={6} delay={2} />
                    <FileText className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-10">RESUME</span>
                    <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    data-cursor="REQUEST"
                    title="Set NEXT_PUBLIC_RESUME_URL in Vercel or .env.local to link your Google Drive resume"
                    aria-label="Resume — link pending configuration, jump to contact section"
                    className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-[3px] border border-dashed border-[var(--rule-strong)] bg-[var(--surface)]/75 px-5 font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>RESUME</span>
                  </a>
                )}
              </Magnet>
            </div>
          </div>

          {/* Mobile/tablet tech node grid with larger icons */}
          <div className="mt-8 grid w-full max-w-[580px] grid-cols-2 gap-2.5 sm:grid-cols-4 lg:hidden">
            {TECH_NODES.map((node) => (
              <div
                key={node.id}
                className="relative flex items-center gap-3 overflow-hidden rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2.5"
              >
                <BorderBeam duration={7} delay={node.beamDelay} />
                <span className="relative z-10 text-[var(--ink)]">{node.icon}</span>
                <div className="relative z-10 text-left leading-tight">
                  <div className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--ink)]">
                    {node.label}
                  </div>
                  <div className="font-mono text-[8px] tracking-[0.12em] text-[var(--subtle)]">
                    {node.code}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom telemetry bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-3 pb-2 sm:px-5">
        <span
          aria-hidden="true"
          className="hidden font-mono text-[10px] tracking-[0.12em] tabular-nums text-[var(--subtle)] sm:inline"
        >
          {viewportSize.w} × {viewportSize.h} PX
        </span>

        <div className="mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
          <span>DEHRADUN, IN</span>
          <span aria-hidden="true">{"//"}</span>
          <ISTClock />
          <span aria-hidden="true">{"//"}</span>
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <span>SCROLL TO INSPECT</span>
            <ArrowDown className="animate-scroll-cue h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <span
          aria-hidden="true"
          className="hidden w-[116px] text-right font-mono text-[10px] tracking-[0.12em] text-[var(--subtle)] sm:inline"
        >
          MONOCHROME_V5
        </span>
      </div>
    </section>
  );
}
