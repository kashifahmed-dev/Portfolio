import Image from "next/image";

export default function HeroPortrait() {
  return (
    <figure className="w-full max-w-[380px] lg:max-w-none">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#0A0A0A]/16 bg-[#E8E7E2]">
        <Image
          src="/portrait.jpg"
          alt="Monochrome editorial portrait of Kashif Ahmead, Full-stack and systems developer"
          fill
          priority
          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 380px, 34vw"
          className="object-cover object-top grayscale contrast-[1.06]"
        />
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[#62615C]">
        <span>FIG. 01 — KASHIF AHMEAD</span>
        <span>DEHRADUN, IN</span>
      </figcaption>
    </figure>
  );
}
