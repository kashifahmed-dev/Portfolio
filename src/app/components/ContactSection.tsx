"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_LINKS } from "@/data/portfolio";
import ActionButton from "./ActionButton";
import GitHubIcon from "./GitHubIcon";
import ISTClock from "./ISTClock";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-[#0A0A0A] text-[#F4F3EF] pt-20 pb-12 md:pt-28 md:pb-14"
    >
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F3EF]/14 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A6A59F]">
          <span>06 / CONTACT</span>
          <span className="inline-flex items-center gap-2 text-[#F4F3EF]">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#F4F3EF]" />
            OPEN TO 2026 INTERNSHIPS
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="contact-title"
              className="text-[clamp(2.6rem,5.8vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#F4F3EF] [text-wrap:balance]"
            >
              Let&apos;s build something worth maintaining.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.68] text-[#A6A59F]">
              Available for paid software engineering internships and systems
              engineering collaborations. Reach out directly by email or inspect
              the code on GitHub.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton
                href={`mailto:${SITE_LINKS.email}`}
                variant="primary"
                surface="dark"
                ariaLabel={`Send email to ${SITE_LINKS.email}`}
                icon={<Mail className="h-4 w-4" strokeWidth={1.7} />}
              >
                {SITE_LINKS.email}
              </ActionButton>

              <ActionButton
                onClick={handleCopy}
                variant="secondary"
                surface="dark"
                ariaLabel="Copy email address to clipboard"
                icon={
                  copied ? (
                    <Check className="h-4 w-4" strokeWidth={1.8} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.6} />
                  )
                }
              >
                {copied ? "Email copied" : "Copy email"}
              </ActionButton>
            </div>

            {/* Accessible live announcement for screen readers */}
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard." : ""}
            </span>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href={SITE_LINKS.nexusRepo}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] text-[#A6A59F] transition-colors duration-200 hover:text-[#F4F3EF]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Nexus Repository</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.7}
                />
              </a>

              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] text-[#A6A59F] transition-colors duration-200 hover:text-[#F4F3EF]"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.7}
                />
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#F4F3EF]/14 pt-7 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A6A59F] sm:flex-row sm:items-center">
          <span>© 2026 Kashif Ahmead · Engineering Field Notes</span>
          <div className="flex items-center gap-3">
            <span>Dehradun, India</span>
            <span aria-hidden="true">/</span>
            <ISTClock surface="dark" />
          </div>
        </footer>
      </div>
    </section>
  );
}
