"use client";

import { useEffect, useState } from "react";

interface ISTClockProps {
  surface?: "light" | "dark";
}

export default function ISTClock({ surface = "light" }: ISTClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const isDark = surface === "dark";

  return (
    <span
      suppressHydrationWarning
      className={`font-mono text-[11px] uppercase tracking-[0.08em] tabular-nums ${
        isDark ? "text-[#A6A59F]" : "text-[#62615C]"
      }`}
    >
      IST{" "}
      <span className={isDark ? "text-[#F4F3EF]" : "text-[#0A0A0A]"}>
        {time ?? "--:--:--"}
      </span>
    </span>
  );
}
