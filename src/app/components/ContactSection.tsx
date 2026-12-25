"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Command, Copy, Mail, Send } from "lucide-react";
import { SITE_LINKS } from "@/data/portfolio";
import BorderBeam from "@/components/tech/BorderBeam";
import DecryptedText from "@/components/tech/DecryptedText";
import Magnet from "@/components/Magnet";
import ShinyText from "@/components/ShinyText";
import SpotlightCard from "@/components/tech/SpotlightCard";
import GitHubIcon from "./GitHubIcon";
import ISTClock from "./ISTClock";
import { useMonochromeTheme } from "./PortfolioShell";

const INQUIRY_TOPICS = [
  "Internship 2026",
  "Full-Stack Role",
  "Systems / MCP",
  "Collaboration",
] as const;

export default function ContactSection() {
  const { theme, openCommandPalette } = useMonochromeTheme();
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>("Internship 2026");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const mailtoHref = `mailto:${SITE_LINKS.email}?subject=${encodeURIComponent(
    `[${topic}] Hello Kashif`
  )}${message.trim() ? `&body=${encodeURIComponent(message.trim())}` : ""}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative w-full scroll-mt-[72px] overflow-hidden border-t border-[var(--rule)] bg-[var(--bg)] px-4 pb-12 pt-16 sm:px-8 lg:px-10 lg:pb-14 lg:pt-24"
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

      <div className="relative z-10 mx-auto max-w-[1280px] px-2 sm:px-4">
        {/* Header bar */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-5">
          <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
            <BorderBeam duration={9} />
            <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
            <DecryptedText text="06 // CONTACT & DISPATCH" className="relative z-10" />
            <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
          </div>

          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--ink)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
            OPEN TO 2026 INTERNSHIPS
          </span>
        </div>

        {/* Main CTA Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Headline & Direct Actions */}
          <div className="space-y-7 lg:col-span-7">
            <h2
              id="contact-title"
              className="text-[clamp(2.4rem,5.4vw,4.7rem)] font-semibold leading-[0.96] tracking-[-0.04em] [text-wrap:balance]"
            >
              <ShinyText
                text="Let's build something worth maintaining."
                color={theme === "dark" ? "#ecebe6" : "#0a0a0a"}
                shineColor={theme === "dark" ? "#ffffff" : "#55544f"}
                speed={4.2}
                delay={1.0}
                shineWidth={30}
              />
            </h2>

            <p className="max-w-[50ch] text-[15.5px] leading-[1.7] text-[var(--muted)]">
              Available for paid software engineering internships, full-stack web builds, and local-first systems collaborations. Reach out directly by email or inspect every repository on GitHub.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={40} magnetStrength={3.2} maxOffset={7}>
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="group relative inline-flex h-11 items-center gap-2.5 overflow-hidden rounded-[3px] bg-[var(--pill-bg)] px-5 font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--pill-ink)] transition-opacity hover:opacity-95"
                >
                  <span
                    aria-hidden="true"
                    className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[var(--shimmer-ink)] to-transparent"
                  />
                  <Mail className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{SITE_LINKS.email}</span>
                </a>
              </Magnet>

              <Magnet padding={40} magnetStrength={3.2} maxOffset={7}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-5 font-mono text-[11px] tracking-[0.1em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? "COPIED" : "COPY EMAIL"}</span>
                </button>
              </Magnet>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard." : ""}
            </span>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href={SITE_LINKS.nexusRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[11.5px] tracking-[0.06em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Nexus Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[11.5px] tracking-[0.06em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right Quick Dispatch Draft Card */}
          <div className="lg:col-span-5">
            <SpotlightCard withBeam beamDuration={12} className="p-5 sm:p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--rule)] pb-3 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
                  <span>[ QUICK DISPATCH ]</span>
                  <span>MAILTO DRAFT</span>
                </div>

                <div className="space-y-2">
                  <span className="block font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]">
                    SUBJECT TOPIC
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {INQUIRY_TOPICS.map((item) => {
                      const active = item === topic;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`cursor-pointer rounded-[3px] border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors ${
                            active
                              ? "border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]"
                              : "border-[var(--rule)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="dispatch-note"
                    className="block font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]"
                  >
                    SHORT NOTE (OPTIONAL)
                  </label>
                  <textarea
                    id="dispatch-note"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, timeline, or project context..."
                    className="w-full resize-none rounded-[4px] border border-[var(--rule-strong)] bg-[var(--bg)] px-3 py-2.5 text-[13.5px] leading-[1.55] text-[var(--ink)] placeholder:text-[var(--subtle)] focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>

                <a
                  href={mailtoHref}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[3px] border border-[var(--ink)] bg-[var(--pill-bg)] font-mono text-[10.5px] font-medium tracking-[0.14em] text-[var(--pill-ink)] transition-opacity hover:opacity-92"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>COMPOSE EMAIL DRAFT</span>
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Architectural Footer */}
        <footer className="mt-16 flex flex-col gap-6 border-t border-[var(--rule)] pt-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10.5px] tracking-[0.12em] text-[var(--muted)]">
              <Link href="/#hero" className="transition-colors hover:text-[var(--ink)]">
                01 HERO
              </Link>
              <Link href="/#projects" className="transition-colors hover:text-[var(--ink)]">
                02 PROJECTS
              </Link>
              <Link href="/#stack" className="transition-colors hover:text-[var(--ink)]">
                03 STACK
              </Link>
              <Link href="/#decisions" className="transition-colors hover:text-[var(--ink)]">
                04 NOTES
              </Link>
              <Link href="/#about" className="transition-colors hover:text-[var(--ink)]">
                05 ABOUT
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] px-3 font-mono text-[10px] tracking-[0.1em] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
              >
                <Command className="h-3 w-3" />
                <span>CTRL+K</span>
              </button>

              <Magnet padding={24} magnetStrength={4} maxOffset={5}>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Back to top"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3 font-mono text-[10px] tracking-[0.12em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <ArrowUp className="h-3 w-3" />
                  <span>TOP</span>
                </button>
              </Magnet>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--subtle)] sm:flex-row sm:items-center">
            <span>© 2026 Kashif Ahmead · Obsidian Precision Instrument v5</span>
            <div className="flex flex-wrap items-center gap-3">
              <span>Dehradun, India</span>
              <span aria-hidden="true">/</span>
              <ISTClock />
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
