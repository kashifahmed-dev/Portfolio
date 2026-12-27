import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "./components/Navbar";
import BorderBeam from "@/components/tech/BorderBeam";
import DecryptedText from "@/components/tech/DecryptedText";
import Magnet from "@/components/Magnet";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="relative flex min-h-[calc(100dvh-72px)] w-full items-center justify-center overflow-hidden px-4 py-16 sm:px-8"
      >
        {/* Architectural drafting frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[var(--rule)] sm:inset-5"
        >
          <span className="absolute -left-[5px] -top-[8px] font-mono text-[12px] text-[var(--subtle)]">+</span>
          <span className="absolute -right-[5px] -top-[8px] font-mono text-[12px] text-[var(--subtle)]">+</span>
          <span className="absolute -bottom-[8px] -left-[5px] font-mono text-[12px] text-[var(--subtle)]">+</span>
          <span className="absolute -bottom-[8px] -right-[5px] font-mono text-[12px] text-[var(--subtle)]">+</span>
        </div>

        {/* Concentric subtle drafting crosshair */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="h-[340px] w-[340px] rounded-full border border-dashed border-[var(--rule)] sm:h-[460px] sm:w-[460px]" />
          <span className="absolute h-px w-full max-w-[780px] bg-[var(--rule)] opacity-60" />
        </div>

        <div className="relative z-10 flex max-w-[540px] flex-col items-center text-center">
          <div className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--ink)]">
            <BorderBeam duration={8} />
            <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
            <DecryptedText text="ERR_404 // ROUTE UNMAPPED" className="relative z-10" />
            <span aria-hidden="true" className="relative z-10 text-[var(--muted)]">+</span>
          </div>

          <h1 className="mt-6 font-mono text-[clamp(4.5rem,14vw,7.5rem)] font-semibold leading-none tracking-[-0.06em] text-[var(--ink)]">
            404
          </h1>

          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-[var(--muted)]">
            The requested coordinate does not exist in this portfolio index. Return to the main canvas or inspect shipped systems directly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Magnet padding={36} magnetStrength={3.5} maxOffset={7}>
              <Link
                href="/"
                className="inline-flex h-11 items-center gap-2 rounded-[3px] bg-[var(--pill-bg)] px-6 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--pill-ink)] transition-opacity hover:opacity-92"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RETURN HOME</span>
              </Link>
            </Magnet>

            <Magnet padding={36} magnetStrength={3.5} maxOffset={7}>
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--surface)] px-6 font-mono text-[11px] tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <span>VIEW PROJECTS</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Magnet>
          </div>
        </div>
      </main>
    </>
  );
}
