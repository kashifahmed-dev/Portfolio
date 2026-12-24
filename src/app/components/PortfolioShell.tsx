"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import DraftingRulerScrollbar from "./DraftingRulerScrollbar";

export type MonochromeTheme = "dark" | "light";

interface ThemeContextValue {
  theme: MonochromeTheme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useMonochromeTheme() {
  return useContext(ThemeContext);
}

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<MonochromeTheme>(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("ka-theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("ka-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="relative min-h-dvh w-full bg-[var(--bg)] text-[var(--ink)] lg:pr-[56px]">
        {children}
        <DraftingRulerScrollbar />
      </div>
    </ThemeContext.Provider>
  );
}
