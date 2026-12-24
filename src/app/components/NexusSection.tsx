"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ENGINEERING_DECISIONS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function NexusPolicyDiagram() {
  const stages = [
    { step: "01", title: "MCP Tool Call", meta: "Typed schema" },
    { step: "02", title: "Risk Classifier", meta: "Read / Approve / Block" },
    { step: "03", title: "PIN & Lock Gate", meta: "Host state + lease" },
    { step: "04", title: "C# / PowerShell", meta: "Audited execution" },
  ];

  return (
    <figure className="mt-6 border border-[#0A0A0A]/14 bg-[#E8E7E2] p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        {stages.map((s, idx) => (
          <div
            key={s.step}
            className="relative border border-[#0A0A0A]/14 bg-[#F1F0EC] p-3"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#62615C]">
              <span>STAGE {s.step}</span>
              {idx < stages.length - 1 && (
                <span aria-hidden="true" className="hidden sm:inline">
                  →
                </span>
              )}
            </div>
            <div className="mt-1.5 text-[13px] font-semibold text-[#0A0A0A]">
              {s.title}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-[#62615C]">
              {s.meta}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#62615C]">
        FIG. 02 — Nexus execution guardrail pipeline (MCP to local Windows host)
      </figcaption>
    </figure>
  );
}

export default function NexusSection() {
  const [openId, setOpenId] = useState<string>(ENGINEERING_DECISIONS[0].id);

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-title"
      className="bg-[#F1F0EC] text-[#0A0A0A] py-20 md:py-28"
    >
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/14 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#62615C]">
          <span>03 / ENGINEERING NOTES</span>
          <span>DECISION LOG</span>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="engineering-title"
              className="text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A] [text-wrap:balance]"
            >
              Engineering Decision Log
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.68] text-[#62615C] lg:justify-self-end">
            Concrete architectural choices from shipped projects—documenting the
            problem, constraints, trade-offs, and practical outcomes.
          </p>
        </div>

        {/* Accessible Accordion / Disclosure Log */}
        <div className="border-t border-[#0A0A0A]/14">
          {ENGINEERING_DECISIONS.map((entry) => {
            const isOpen = openId === entry.id;
            const panelId = `decision-panel-${entry.id}`;
            return (
              <div
                key={entry.id}
                className="border-b border-[#0A0A0A]/14"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? "" : entry.id)}
                  className="group flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:bg-[#0A0A0A]/[0.025] cursor-pointer"
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C] shrink-0">
                      NOTE {entry.number} · {entry.project}
                    </span>
                    <span className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                      {entry.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center border border-[#0A0A0A]/16 text-[#0A0A0A] transition-colors duration-200 group-hover:border-[#0A0A0A]"
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                      strokeWidth={1.7}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-8 pt-2"
                  >
                    <dl className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
                      <div className="lg:col-span-6 space-y-1">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
                          Problem
                        </dt>
                        <dd className="text-[15px] leading-[1.68] text-[#0A0A0A]">
                          {entry.problem}
                        </dd>
                      </div>

                      <div className="lg:col-span-6 space-y-1">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
                          Constraint
                        </dt>
                        <dd className="text-[15px] leading-[1.68] text-[#62615C]">
                          {entry.constraint}
                        </dd>
                      </div>

                      <div className="lg:col-span-4 space-y-1 border-t border-[#0A0A0A]/10 pt-4">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
                          Chosen Approach
                        </dt>
                        <dd className="text-[14px] leading-[1.65] text-[#0A0A0A]">
                          {entry.approach}
                        </dd>
                      </div>

                      <div className="lg:col-span-4 space-y-1 border-t border-[#0A0A0A]/10 pt-4">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
                          Trade-off
                        </dt>
                        <dd className="text-[14px] leading-[1.65] text-[#62615C]">
                          {entry.tradeoff}
                        </dd>
                      </div>

                      <div className="lg:col-span-4 space-y-1 border-t border-[#0A0A0A]/10 pt-4">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
                          Practical Result
                        </dt>
                        <dd className="text-[14px] leading-[1.65] text-[#0A0A0A]">
                          {entry.result}
                        </dd>
                      </div>
                    </dl>

                    {entry.hasArchitectureDiagram && <NexusPolicyDiagram />}

                    {entry.excerpt && (
                      <figure className="mt-6 border border-[#0A0A0A]/14 bg-[#E8E7E2] p-4 sm:p-5">
                        <pre className="overflow-x-auto font-mono text-[12px] sm:text-[13px] leading-[1.7] text-[#0A0A0A]">
                          {entry.excerpt.lines.join("\n")}
                        </pre>
                        <figcaption className="mt-2.5 border-t border-[#0A0A0A]/10 pt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#62615C]">
                          {entry.excerpt.caption}
                        </figcaption>
                      </figure>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
