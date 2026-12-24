"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectRecord } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import GitHubIcon from "./GitHubIcon";

function ProjectSchematic({ project }: { project: ProjectRecord }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-[#F4F3EF]/14 pb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6A59F]">
        <span>SYSTEM {project.number} / ARCHITECTURE</span>
        <span className="tabular-nums">{project.year}</span>
      </div>

      <div>
        <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[#F4F3EF]">
          {project.title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.65] text-[#A6A59F]">
          {project.summary}
        </p>
      </div>

      {/* Structured Factual Flow Diagram */}
      <ol className="space-y-2 border-y border-[#F4F3EF]/12 py-5">
        {project.diagramNodes.map((node, idx) => (
          <li
            key={node.label}
            className="flex items-start justify-between gap-4 border border-[#F4F3EF]/12 bg-[#111110] px-3.5 py-2.5"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F4F3EF]">
                {node.label}
              </div>
              <div className="mt-0.5 text-[13px] leading-[1.5] text-[#A6A59F]">
                {node.detail}
              </div>
            </div>
            <span
              aria-hidden="true"
              className="font-mono text-[11px] text-[#A6A59F]/60 tabular-nums"
            >
              {idx < project.diagramNodes.length - 1 ? "↓" : "■"}
            </span>
          </li>
        ))}
      </ol>

      <div className="space-y-3 text-[13px] leading-[1.6]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A6A59F]">
            Role &amp; Ownership
          </span>
          <p className="mt-1 text-[#F4F3EF]">{project.ownership}</p>
        </div>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A6A59F]">
            Practical Outcome
          </span>
          <p className="mt-1 text-[#A6A59F]">{project.impact}</p>
        </div>
      </div>

      <div className="pt-1">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-[44px] items-center gap-2.5 border border-[#F4F3EF]/25 px-4 font-mono text-[12px] text-[#F4F3EF] transition-colors duration-200 hover:border-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#0A0A0A]"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>{project.repoLabel}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.7}
          />
        </a>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const reduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-[#0A0A0A] text-[#F4F3EF] py-20 md:py-28"
    >
      <div className="container-x">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F3EF]/14 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A59F]">
          <span>02 / PROOF OF WORK</span>
          <span>4 SHIPPED SYSTEMS</span>
        </div>

        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="work-title"
              className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#F4F3EF] [text-wrap:balance]"
            >
              Selected Systems
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.68] text-[#A6A59F] lg:justify-self-end">
            Full-stack applications, typed backend APIs, and local-first Windows
            tooling. Select or focus any row to inspect its architecture and
            engineering ownership.
          </p>
        </div>

        {/* Desktop: 7-col Index + 5-col Sticky Preview Panel */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Project Index */}
          <div className="lg:col-span-7 border-t border-[#F4F3EF]/14">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  tabIndex={0}
                  aria-current={isSelected ? "true" : undefined}
                  className={cn(
                    "group border-b border-[#F4F3EF]/14 py-7 transition-colors duration-200 cursor-pointer outline-none",
                    "focus-visible:bg-[#F4F3EF]/[0.06]",
                    isSelected ? "bg-[#F4F3EF]/[0.04]" : "hover:bg-[#F4F3EF]/[0.025]",
                  )}
                >
                  <div className="px-2 sm:px-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[12px] tabular-nums text-[#A6A59F]">
                          {project.number}
                        </span>
                        <h3 className="text-[20px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#F4F3EF]">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A6A59F]">
                        <span>{project.status}</span>
                        <span aria-hidden="true">/</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                    </div>

                    <p className="mt-3 max-w-[58ch] pl-0 sm:pl-8 text-[15px] leading-[1.65] text-[#A6A59F]">
                      {project.purpose}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pl-0 sm:pl-8">
                      <ul
                        aria-label={`${project.title} stack`}
                        className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#A6A59F]/85"
                      >
                        {project.stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} on GitHub`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[12px] text-[#F4F3EF] underline decoration-[#F4F3EF]/30 underline-offset-4 transition-colors duration-200 hover:decoration-[#F4F3EF]"
                      >
                        <span>{project.repoLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                      </a>
                    </div>

                    {/* Mobile / Tablet Inline Evidence Fallback (no hover reliance) */}
                    <div className="mt-5 border-t border-[#F4F3EF]/10 pt-4 lg:hidden">
                      <p className="text-[13px] leading-[1.6] text-[#F4F3EF]/90">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A6A59F]">
                          Ownership:{" "}
                        </span>
                        {project.ownership}
                      </p>
                      <p className="mt-2 text-[13px] leading-[1.6] text-[#A6A59F]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#A6A59F]">
                          Outcome:{" "}
                        </span>
                        {project.impact}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Editorial Preview Panel (Desktop) */}
          <aside
            aria-label="Selected project architecture preview"
            className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 border border-[#F4F3EF]/14 bg-[#0F0F0E] p-7"
          >
            {reduced ? (
              <ProjectSchematic project={activeProject} />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectSchematic project={activeProject} />
                </motion.div>
              </AnimatePresence>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
