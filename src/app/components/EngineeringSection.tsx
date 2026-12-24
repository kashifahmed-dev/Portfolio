"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Layers, ShieldCheck, TerminalSquare, Zap } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import GitHubIcon from "./GitHubIcon";
import { AnimeStaggerGrid, MaskReveal, RevealLine, ScrollFade } from "./ScrollReveal";
import { cn } from "@/lib/utils";

const GITHUB_PROFILE = "https://github.com/kashifahmed-dev";

const ENGINEERING_PILLARS = [
  {
    id: "architecture",
    step: "01",
    title: "Full-stack architecture",
    summary:
      "Designing clean boundaries across Next.js frontends, Express and FastAPI services, and Prisma-backed relational schemas.",
    icon: Layers,
    command: "architecture --layers web,api,orm --strict-types",
    logs: [
      "[api] shared TypeScript contracts across client and server",
      "[db] Prisma schema migrations with predictable indexing",
      "[deploy] Vercel frontend + Render/Cloudflare backend pipelines",
    ],
  },
  {
    id: "guardrails",
    step: "02",
    title: "Security & execution safety",
    summary:
      "Building explicit permission gates, PIN lock checks, and command risk classification before any privileged action runs.",
    icon: ShieldCheck,
    command: "policy verify --tier read|approval|blocked",
    logs: [
      "[guard] AST and flag inspection before OS shell dispatch",
      "[auth] timed PIN sessions and host-lock verification",
      "[audit] structured action logs for every remote command",
    ],
  },
  {
    id: "desktop",
    step: "03",
    title: "Systems & protocol tooling",
    summary:
      "Connecting web dashboards to native Windows companions, Electron desktop apps, and custom Model Context Protocol servers.",
    icon: TerminalSquare,
    command: "runtime bridge --electron --csharp-service --mcp",
    logs: [
      "[mcp] typed tool schemas for files, processes, and telemetry",
      "[win] native C# companion service with low-overhead IPC",
      "[tasks] long-running commands auto-promoted with stdout peek",
    ],
  },
  {
    id: "frontend",
    step: "04",
    title: "Frontend craft & motion",
    summary:
      "Delivering readable interfaces with restrained dark-first design tokens, Anime.js scroll choreography, and keyboard accessibility.",
    icon: Zap,
    command: "ui audit --contrast AA --reduced-motion --fps 60",
    logs: [
      "[motion] GPU-composited scroll reveals via Anime.js v5",
      "[a11y] full keyboard focus rings and reduced-motion fallbacks",
      "[perf] lean client islands over static Next.js 16 routes",
    ],
  },
] as const;

export default function EngineeringSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ENGINEERING_PILLARS[activeIdx];

  return (
    <section
      id="engineering"
      className="relative py-20 md:py-28"
      aria-labelledby="engineering-title"
    >
      <div className="container-x">
        <RevealLine className="mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <p className="text-[13px] font-medium text-neutral-400 mb-2">
                Engineering approach
              </p>
              <MaskReveal>
                <h2
                  id="engineering-title"
                  className="text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                >
                  How I build software
                </h2>
              </MaskReveal>
            </div>

            <ScrollFade delay={0.08}>
              <p className="text-neutral-400 text-[15px] sm:text-[16px] leading-[1.7]">
                Whether shipping a customer-facing dashboard or a Windows
                automation daemon, I prioritize{" "}
                <span className="highlight">clear system boundaries</span>,
                typed contracts, and predictable failure handling over quick
                demos.
              </p>
            </ScrollFade>

            <ScrollFade delay={0.14}>
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-neutral-200 border-b border-orange-50/20 pb-1.5 w-fit transition-colors duration-200 hover:border-brand hover:text-brand"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Inspect repositories on GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </ScrollFade>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <AnimeStaggerGrid
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              staggerMs={75}
            >
              {ENGINEERING_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = idx === activeIdx;
                return (
                  <div key={pillar.id} data-anime-item>
                    <SpotlightCard
                      spotlightColor="rgba(255, 237, 213, 0.1)"
                      intensity={0.65}
                      borderGlow={0.45}
                      className={cn(
                        "h-full rounded-xl border transition-colors duration-250",
                        isActive
                          ? "border-orange-50/35 bg-neutral-900/80"
                          : "border-orange-50/15 bg-black/25 hover:border-orange-50/30",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        onMouseEnter={() => setActiveIdx(idx)}
                        className="h-full w-full p-5 text-left cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={cn(
                              "grid h-9 w-9 place-items-center rounded-lg border transition-colors duration-200",
                              isActive
                                ? "border-orange-100/40 bg-orange-900/40 text-orange-100"
                                : "border-orange-50/15 bg-neutral-950 text-neutral-400",
                            )}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.6} />
                          </div>
                          <span
                            className={cn(
                              "font-mono text-[11px]",
                              isActive ? "text-orange-100" : "text-neutral-500",
                            )}
                          >
                            {pillar.step}
                          </span>
                        </div>

                        <h3 className="font-display text-[16px] font-semibold tracking-tight text-white mb-1.5">
                          {pillar.title}
                        </h3>
                        <p className="text-neutral-400 text-[13px] leading-relaxed">
                          {pillar.summary}
                        </p>
                      </button>
                    </SpotlightCard>
                  </div>
                );
              })}
            </AnimeStaggerGrid>

            <ScrollFade delay={0.12}>
              <div className="rounded-xl border border-orange-50/15 bg-[#0c0c0c] overflow-hidden">
                <div className="flex items-center justify-between border-b border-orange-50/12 px-4 py-2.5 font-mono text-[11px] text-neutral-400">
                  <span>engineering-notes // pillar-{current.step}</span>
                  <span className="text-orange-100/80">production checklist</span>
                </div>

                <div className="p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[144px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-2"
                    >
                      <div className="text-white flex items-start gap-2">
                        <span className="text-orange-100 select-none">$</span>
                        <span className="break-all">{current.command}</span>
                      </div>
                      <div className="space-y-1 pt-1 text-neutral-400">
                        {current.logs.map((line) => (
                          <div key={line} className="break-words">
                            {line}
                          </div>
                        ))}
                        <div className="text-neutral-200 pt-1">
                          <span className="text-orange-100">&gt;</span> verified
                          <span className="cursor-blink ml-1 inline-block h-3.5 w-1.5 align-middle bg-orange-100" />
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </ScrollFade>
          </div>
        </div>
      </div>
    </section>
  );
}
