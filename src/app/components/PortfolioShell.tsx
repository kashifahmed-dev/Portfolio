import type { ReactNode } from "react";

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh w-full bg-[#F1F0EC] text-[#0A0A0A]">
      {children}
    </div>
  );
}
