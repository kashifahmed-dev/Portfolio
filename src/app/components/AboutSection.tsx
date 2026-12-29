"use client";

import Image from "next/image";
import { ABOUT_METADATA, ENGINEERING_PRINCIPLES } from "@/data/portfolio";
import DecryptedText from "@/components/tech/DecryptedText";
import GlareHover from "@/components/GlareHover";
import BlurText from "@/components/BlurText";
import ScrollRevealText from "@/components/ScrollRevealText";
import ScrambledText from "@/components/ScrambledText";
import SpotlightCard from "@/components/tech/SpotlightCard";
import { AnimeStaggerGrid, RevealLine } from "./ScrollReveal";
import { useMonochromeTheme } from "./PortfolioShell";

export default function AboutSection() {
  const { theme } = useMonochromeTheme();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative w-full scroll-mt-[72px] overflow-hidden border-t border-[var(--rule)] bg-[var(--surface)]/35 px-4 py-16 sm:px-8 lg:px-10 lg:py-24"
    >

      <div className="relative z-10 mx-auto max-w-[1280px] space-y-12 px-2 sm:px-4">
        {/* Section header */}
        <div className="flex flex-col gap-4 border-b border-[var(--rule)] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">[</span>
              <DecryptedText text="05 // ABOUT & CAPABILITIES" className="relative z-10" />
              <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">]</span>
            </div>

            <h2
              id="about-title"
              className="text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--ink)]"
            >
              <BlurText
                text="About Kashif."
                animateBy="letters"
                delay={45}
                direction="bottom"
                className="text-[var(--ink)]"
              />
            </h2>
          </div>

          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
            30.3165° N · 78.0322° E
          </span>
        </div>

        {/* Profile & Principles Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Portrait Dossier Card + Metadata */}
          <div className="space-y-6 lg:col-span-5">
            <GlareHover
              width="100%"
              height="auto"
              borderRadius="6px"
              glareOpacity={theme === "dark" ? 0.16 : 0.08}
              glareSize={28}
              rimGlint={false}
              className="block w-full"
            >
              <SpotlightCard withBeam beamDuration={11} className="w-full p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--bg)]">
                  <Image
                    src="/portrait.jpg"
                    alt="Portrait of Kashif Ahmead, Full-Stack and Systems Developer"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top grayscale contrast-110 transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] text-white/90">
                    <span>KASHIF AHMEAD</span>
                    <span>BCA // 2026</span>
                  </div>
                </div>
              </SpotlightCard>
            </GlareHover>

            <dl className="divide-y divide-[var(--rule)] border border-[var(--rule-strong)] bg-[var(--surface)]/55">
              {ABOUT_METADATA.map((item) => (
                <div key={item.label} className="px-4 py-3.5 transition-colors hover:bg-[var(--surface)]">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--subtle)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[14px] font-medium leading-[1.5] text-[var(--ink)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Narrative Statement + Principles */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <ScrollRevealText
                text="I enjoy taking software from schema design and local OS integration all the way to the finished web interface."
                className="max-w-[54ch] text-[clamp(1.25rem,2.3vw,1.65rem)] font-medium leading-[1.38] tracking-[-0.02em] text-[var(--ink)]"
              />
              <ScrambledText
                text="While completing my BCA at ITM Dehradun, I build multi-service tools that solve concrete workflow problems—pairing TypeScript web frontends with Express, FastAPI, Electron, and C# .NET 10 services designed to stay reliable outside controlled demos."
                className="max-w-[62ch] text-[15px] leading-[1.72] text-[var(--muted)]"
              />
            </div>

            <RevealLine />

            <div className="space-y-4">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--subtle)]">
                [ WORKING PRINCIPLES ]
              </h3>
              <AnimeStaggerGrid staggerMs={90} y={16} className="grid gap-3.5">
                {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                  <div key={principle.title} data-anime-item>
                    <SpotlightCard className="p-5">
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-start">
                        <span className="font-mono text-[11px] tabular-nums text-[var(--subtle)] sm:col-span-2">
                          PR_0{idx + 1}
                        </span>
                        <div className="sm:col-span-10">
                          <h4 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                            {principle.title}
                          </h4>
                          <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--muted)]">
                            {principle.detail}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </AnimeStaggerGrid>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
