"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { animate, stagger } from "animejs";
import { CheckCircle2, Lock, ShieldAlert, ShieldCheck, TerminalSquare } from "lucide-react";
import { ENGINEERING_DECISIONS } from "@/data/portfolio";
import BorderBeam from "@/components/tech/BorderBeam";
import DecryptedText from "@/components/tech/DecryptedText";
import ShinyText from "@/components/ShinyText";
import SpotlightCard from "@/components/tech/SpotlightCard";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useMonochromeTheme } from "./PortfolioShell";

type PolicyTier = "READ_SAFE" | "APPROVAL_REQUIRED" | "BLOCKED";

interface SampleCommand {
  cmd: string;
  tier: PolicyTier;
  reason: string;
  action: string;
}

const SAMPLE_COMMANDS: SampleCommand[] = [
  {
    cmd: "Get-Process | Select-Object -First 8",
    tier: "READ_SAFE",
    reason: "Read-only telemetry inspection; zero filesystem or registry mutation.",
    action: "Execute immediately with audit entry (host unlocked).",
  },
  {
    cmd: "npm run build",
    tier: "APPROVAL_REQUIRED",
    reason: "Long-running build script modifies dist artifacts on host workstation.",
    action: "Verify valid PIN lease; auto-promote to tracked task if > 5000ms.",
  },
  {
    cmd: "Remove-Item -Recurse -Force C:\\Windows\\System32",
    tier: "BLOCKED",
    reason: "Matches critical destructive path rule in deterministic AST policy.",
    action: "Hard-rejected before PowerShell dispatch; alert logged.",
  },
  {
    cmd: "git status --short",
    tier: "READ_SAFE",
    reason: "Non-mutating repository status query within workspace scope.",
    action: "Execute immediately; return structured stdout stream.",
  },
];

function RiskClassifierDemo() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const logRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const sample = SAMPLE_COMMANDS[selectedIdx];

  useEffect(() => {
    const el = logRef.current;
    if (!el || reduced) return;
    const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-trace-line]"));
    if (!rows.length) return;
    const anim = animate(rows, {
      opacity: [0, 1],
      translateX: [-8, 0],
      duration: 360,
      delay: stagger(65),
      ease: "outExpo",
    });
    return () => {
      anim.revert();
    };
  }, [selectedIdx, reduced]);

  return (
    <div className="space-y-3 rounded-[5px] border border-[var(--rule-strong)] bg-[var(--bg)]/85 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
        <span className="inline-flex items-center gap-2 text-[var(--ink)]">
          <TerminalSquare className="h-3.5 w-3.5" />
          <span>POLICY SIMULATOR // ILLUSTRATIVE</span>
        </span>
        <span>CLICK COMMAND TO CLASSIFY</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SAMPLE_COMMANDS.map((item, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={item.cmd}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`cursor-pointer truncate rounded-[3px] border px-2.5 py-1.5 font-mono text-[10.5px] transition-colors ${
                active
                  ? "border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                  : "border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
              }`}
            >
              $ {item.cmd.length > 26 ? `${item.cmd.slice(0, 26)}…` : item.cmd}
            </button>
          );
        })}
      </div>

      <div
        ref={logRef}
        className="space-y-2 rounded-[4px] border border-[var(--rule)] bg-[var(--surface)]/70 p-3.5 font-mono text-[11.5px] leading-[1.6]"
      >
        <div data-trace-line className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2">
          <span className="break-all text-[var(--ink)]">
            <span className="mr-2 text-[var(--subtle)]">&gt;</span>
            {sample.cmd}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.12em] ${
              sample.tier === "READ_SAFE"
                ? "border-[var(--rule-strong)] bg-[var(--bg)] text-[var(--ink)]"
                : sample.tier === "APPROVAL_REQUIRED"
                  ? "border-[var(--ink)]/60 bg-[var(--surface-elevated)] text-[var(--ink)]"
                  : "border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
            }`}
          >
            {sample.tier === "READ_SAFE" && <CheckCircle2 className="h-3 w-3" />}
            {sample.tier === "APPROVAL_REQUIRED" && <Lock className="h-3 w-3" />}
            {sample.tier === "BLOCKED" && <ShieldAlert className="h-3 w-3" />}
            {sample.tier}
          </span>
        </div>
        <div data-trace-line className="text-[var(--muted)]">
          <span className="text-[var(--subtle)]">[reason]</span> {sample.reason}
        </div>
        <div data-trace-line className="text-[var(--ink)]">
          <span className="text-[var(--subtle)]">[action]</span> {sample.action}
          <span className="cursor-blink ml-1.5 inline-block h-3 w-1.5 align-middle bg-[var(--ink)]" />
        </div>
      </div>
    </div>
  );
}

export default function DecisionsSection() {
  const [activeId, setActiveId] = useState(ENGINEERING_DECISIONS[0].id);
  const { theme } = useMonochromeTheme();
  const excerptRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const current =
    ENGINEERING_DECISIONS.find((d) => d.id === activeId) ?? ENGINEERING_DECISIONS[0];

  useEffect(() => {
    const el = excerptRef.current;
    if (!el || reduced) return;
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-excerpt-line]"));
    if (!lines.length) return;
    const anim = animate(lines, {
      opacity: [0, 1],
      translateY: [6, 0],
      duration: 380,
      delay: stagger(75),
      ease: "outExpo",
    });
    return () => {
      anim.revert();
    };
  }, [activeId, reduced]);

  return (
    <section
      id="decisions"
      className="relative w-full scroll-mt-[72px] overflow-hidden border-t border-[var(--rule)] bg-[var(--bg)] px-4 py-16 sm:px-8 lg:px-10 lg:py-20"
    >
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

      <div className="relative z-10 mx-auto max-w-[1280px] space-y-10 px-2 sm:px-4">
        {/* Header */}
        <div className="flex flex-col gap-5 border-b border-[var(--rule)] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
              <BorderBeam duration={9.5} />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
              <DecryptedText
                text="04 // ENGINEERING DECISIONS & TRADE-OFFS"
                className="relative z-10"
              />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
            </div>

            <h2 className="text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <ShinyText
                text="Field Notes."
                color={theme === "dark" ? "#d9d8d3" : "#1c1c1e"}
                shineColor={theme === "dark" ? "#ffffff" : "#000000"}
                speed={3.6}
                delay={0.8}
                shineWidth={35}
              />
            </h2>

            <p className="max-w-[640px] text-[15px] leading-[1.65] text-[var(--muted)]">
              Real architecture trade-offs behind Nexus and System Pilot—covering deterministic command safety, background process promotion, and pragmatic persistence boundaries.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--ink)]" />
            <span>03 DOCUMENTED RECORDS</span>
          </div>
        </div>

        {/* Master-detail layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Rail: Selectable Decision Entries */}
          <div
            role="tablist"
            aria-label="Engineering decision records"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {ENGINEERING_DECISIONS.map((entry) => {
              const active = entry.id === current.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(entry.id)}
                  className={`relative cursor-pointer overflow-hidden rounded-[5px] border p-5 text-left transition-all duration-300 ${
                    active
                      ? "border-[var(--ink)] bg-[var(--surface)]"
                      : "border-[var(--rule)] bg-[var(--surface)]/35 hover:border-[var(--rule-strong)] hover:bg-[var(--surface)]/75"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="decision-active-rail"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] bg-[var(--ink)]"
                    />
                  )}
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                    <span>DECISION_{entry.number}</span>
                    <span className="text-[var(--muted)]">{entry.project}</span>
                  </div>
                  <h3 className="mt-2 text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--ink)]">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[var(--muted)]">
                    {entry.problem}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Detailed Architecture Record */}
          <div className="lg:col-span-7">
            <SpotlightCard withBeam beamDuration={11} className="h-full p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div className="border-b border-[var(--rule)] pb-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                      <span className="rounded-[2px] bg-[var(--pill-bg)] px-2 py-0.5 font-medium text-[var(--pill-ink)]">
                        ADR_{current.number}
                      </span>
                      <span>{current.project.toUpperCase()}</span>
                    </div>
                    <h3 className="mt-2.5 text-[clamp(1.25rem,2.4vw,1.65rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--ink)]">
                      {current.title}
                    </h3>
                  </div>

                  {/* Structured engineering grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[4px] border border-[var(--rule)] bg-[var(--bg)]/60 p-4">
                      <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--subtle)]">
                        01 // PROBLEM
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--muted)]">
                        {current.problem}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[var(--rule)] bg-[var(--bg)]/60 p-4">
                      <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--subtle)]">
                        02 // CONSTRAINT
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--muted)]">
                        {current.constraint}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[var(--rule)] bg-[var(--bg)]/60 p-4 sm:col-span-2">
                      <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--subtle)]">
                        03 // APPROACH
                      </div>
                      <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--ink)]">
                        {current.approach}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[var(--rule)] bg-[var(--bg)]/60 p-4">
                      <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--subtle)]">
                        04 // TRADE-OFF
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--muted)]">
                        {current.tradeoff}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface-elevated)]/65 p-4">
                      <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--ink)]">
                        05 // OUTCOME
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--ink)]">
                        {current.result}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Policy Simulator for Decision 01 */}
                  {current.hasArchitectureDiagram && <RiskClassifierDemo />}

                  {/* Animated Terminal Trace Excerpt for Decision 02 */}
                  {current.excerpt && (
                    <div
                      ref={excerptRef}
                      className="rounded-[5px] border border-[var(--rule-strong)] bg-[var(--bg)]/90 p-4 font-mono text-[11.5px] leading-[1.7]"
                    >
                      <div className="mb-2 border-b border-[var(--rule)] pb-1.5 text-[9.5px] uppercase tracking-[0.14em] text-[var(--subtle)]">
                        {current.excerpt.caption}
                      </div>
                      {current.excerpt.lines.map((line, i) => (
                        <div
                          key={line}
                          data-excerpt-line
                          className={`break-words ${
                            i === 0 ? "text-[var(--ink)]" : "text-[var(--muted)]"
                          }`}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
