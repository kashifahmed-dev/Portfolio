"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import GravityLetters from "@/components/GravityLetters";
import { HERO_STATS, SITE_LINKS } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import Navbar from "./Navbar";
import HeroPortrait from "./HeroPortrait";
import ActionButton from "./ActionButton";
import GitHubIcon from "./GitHubIcon";
import ISTClock from "./ISTClock";

export default function HeroSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <>
      <Navbar />

      <section
        id="top"
        aria-label="Introduction"
        className="bg-[#F1F0EC] text-[#0A0A0A]"
      >
        <div className="container-x pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          {/* Editorial Eyebrow Rule */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/14 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#62615C]">
            <span>01 / INTRODUCTION</span>
            <span>FULL-STACK &amp; SYSTEMS DEVELOPER · DEHRADUN, INDIA</span>
          </div>

          {/* Asymmetric 12-Column Editorial Composition */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left 8 Columns: Gravity Letters Headline + Copy + CTAs */}
            <motion.div
              initial={reduced ? false : { opacity: 0.92, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 lg:col-span-8 flex flex-col items-start"
            >
              {/* Main Display Headline powered by React Bits Gravity Letters */}
              <GravityLetters
                lines={["Reliable software.", "Built beyond the demo."]}
                colors={["#0A0A0A", "#62615C"]}
                grain="glyph"
                grainSize={3.1}
                gravity={1.05}
                cutWidth={28}
                healDelay={0.95}
                rebuildDuration={0.65}
              />

              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#62615C]">
                Interactive headline — swipe or click to fracture &amp; rebuild
              </p>

              {/* Supporting Copy (constrained measure) */}
              <p className="mt-8 max-w-[56ch] text-[17px] sm:text-[18px] leading-[1.68] text-[#62615C]">
                BCA student and software developer in Dehradun focused on{" "}
                <strong className="font-medium text-[#0A0A0A]">
                  Production Web Software
                </strong>
                , typed backend APIs, and local-first desktop tooling across
                TypeScript, Next.js, Node.js, Python, and C#. Seeking paid
                software engineering internships for 2026.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ActionButton
                  href="#work"
                  variant="primary"
                  surface="light"
                  ariaLabel="View selected engineering work"
                  icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />}
                >
                  View selected work
                </ActionButton>

                <ActionButton
                  href={SITE_LINKS.github}
                  external
                  variant="secondary"
                  surface="light"
                  ariaLabel="Open Kashif Ahmead's GitHub profile"
                  icon={<GitHubIcon className="h-4 w-4" />}
                >
                  GitHub profile
                </ActionButton>
              </div>
            </motion.div>

            {/* Right 4 Columns: 4:5 Editorial Monochrome Portrait */}
            <div className="lg:col-span-4">
              <HeroPortrait />
            </div>
          </div>

          {/* Thin Aligned Metadata Strip (Stats + Location + Live IST) */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#0A0A0A]/14 pt-6 sm:grid-cols-12 sm:items-end">
            <dl className="grid grid-cols-3 gap-6 sm:col-span-8">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#62615C]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 text-[24px] sm:text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0A0A0A]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-4 sm:col-span-4 sm:justify-end sm:border-t-0 sm:pt-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#62615C]">
                Dehradun, India
              </span>
              <span aria-hidden="true" className="text-[#0A0A0A]/20">
                /
              </span>
              <ISTClock surface="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
