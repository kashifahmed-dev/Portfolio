import { ABOUT_METADATA, ENGINEERING_PRINCIPLES } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-[#0A0A0A]/14 bg-[#F1F0EC] text-[#0A0A0A] py-20 md:py-28"
    >
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A]/14 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#62615C]">
          <span>05 / ABOUT</span>
          <span>BACKGROUND &amp; PRINCIPLES</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Heading + Factual Metadata */}
          <div className="lg:col-span-5 space-y-8">
            <h2
              id="about-title"
              className="text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A]"
            >
              About Kashif
            </h2>

            <dl className="divide-y divide-[#0A0A0A]/14 border-y border-[#0A0A0A]/14">
              {ABOUT_METADATA.map((item) => (
                <div key={item.label} className="py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#62615C]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-medium leading-[1.55] text-[#0A0A0A]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Concise Statement + Engineering Principles */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <p className="max-w-[54ch] text-[20px] sm:text-[23px] font-medium leading-[1.45] tracking-[-0.02em] text-[#0A0A0A]">
                I enjoy taking software from schema design and local OS
                integration all the way to the finished web interface.
              </p>
              <p className="max-w-[60ch] text-[16px] leading-[1.7] text-[#62615C]">
                While completing my BCA at ITM Dehradun, I spend my time
                building multi-service tools that solve concrete workflow
                problems—pairing TypeScript web frontends with Express, FastAPI,
                Electron, and C# services designed to stay reliable outside
                controlled demos.
              </p>
            </div>

            <div className="border-t border-[#0A0A0A]/14 pt-8">
              <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#62615C]">
                Working Principles
              </h3>
              <ol className="space-y-6">
                {ENGINEERING_PRINCIPLES.map((principle, idx) => (
                  <li
                    key={principle.title}
                    className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#62615C] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-11">
                      <h4 className="text-[16px] font-semibold tracking-[-0.015em] text-[#0A0A0A]">
                        {principle.title}
                      </h4>
                      <p className="mt-1 max-w-[56ch] text-[15px] leading-[1.65] text-[#62615C]">
                        {principle.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
