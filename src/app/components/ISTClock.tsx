"use client";

import { useEffect, useState } from "react";

export default function ISTClock() {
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

  return (
    <span
      suppressHydrationWarning
      className="font-mono text-[10px] uppercase tracking-[0.12em] tabular-nums text-[var(--subtle)]"
    >
      IST{" "}
      <span className="text-[var(--ink)]">{time ?? "--:--:--"}</span>
    </span>
  );
}
