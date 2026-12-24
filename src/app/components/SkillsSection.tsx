import { CAPABILITY_MATRIX } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="border-t border-[#0A0A0A]/14 bg-[#E8E7E2] text-[#0A0A0A] py-20 md:py-28"
    >
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/14 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#62615C]">
          <span>04 / CAPABILITIES</span>
          <span>STACK &amp; EVIDENCE MATRIX</span>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="stack-title"
              className="text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A] [text-wrap:balance]"
            >
              Capabilities &amp; Stack
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.68] text-[#62615C] lg:justify-self-end">
            Every technology listed below is tied directly to shipped code in my
            repositories—organized by engineering layer rather than self-rated
            scores.
          </p>
        </div>

        {/* Compact Static Editorial Matrix */}
        <div className="border-t border-[#0A0A0A]/16">
          <div className="hidden md:grid md:grid-cols-12 gap-6 border-b border-[#0A0A0A]/14 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
            <div className="md:col-span-3">Area</div>
            <div className="md:col-span-5">Technologies</div>
            <div className="md:col-span-4">Project Evidence</div>
          </div>

          {CAPABILITY_MATRIX.map((row) => (
            <div
              key={row.area}
              className="grid grid-cols-1 gap-3 border-b border-[#0A0A0A]/14 py-6 md:grid-cols-12 md:gap-6 md:items-baseline"
            >
              <h3 className="md:col-span-3 text-[16px] font-semibold tracking-[-0.015em] text-[#0A0A0A]">
                {row.area}
              </h3>

              <div className="md:col-span-5 flex flex-wrap gap-x-2 gap-y-1.5">
                {row.technologies.map((tech, idx) => (
                  <span
                    key={tech}
                    className="font-mono text-[12px] text-[#0A0A0A]"
                  >
                    {tech}
                    {idx < row.technologies.length - 1 ? " ·" : ""}
                  </span>
                ))}
              </div>

              <p className="md:col-span-4 text-[14px] leading-[1.6] text-[#62615C]">
                {row.evidence}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
