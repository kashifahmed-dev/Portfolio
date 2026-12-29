"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import ClickSpark from "@/components/ClickSpark";
import CustomCursor from "./CustomCursor";
import DraftingRulerScrollbar from "./DraftingRulerScrollbar";
import SmoothScroll from "./SmoothScroll";

const CommandPalette = dynamic(() => import("./CommandPalette"), {
  ssr: false,
});

export type MonochromeTheme = "dark" | "light";

interface ThemeContextValue {
  theme: MonochromeTheme;
  toggleTheme: () => void;
  openCommandPalette: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  openCommandPalette: () => {},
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
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("ka-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const openCommandPalette = useCallback(() => {
    setPaletteOpen(true);
  }, []);

  const sparkColor = theme === "dark" ? "#f4f3ef" : "#0a0a0a";

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, openCommandPalette }}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SmoothScroll />
      <CustomCursor />
      <div aria-hidden="true" className="grain-overlay" />

      <ClickSpark
        sparkColor={sparkColor}
        sparkSize={11}
        sparkRadius={26}
        sparkCount={8}
        sparkWidth={1.35}
        duration={420}
        shape="line"
        ring
        randomness={0.18}
        className="min-h-dvh w-full"
      >
        <div className="relative min-h-dvh w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)] lg:pr-[56px]">
          {children}
          <DraftingRulerScrollbar />
        </div>
      </ClickSpark>

      {paletteOpen && (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}
    </ThemeContext.Provider>
  );
}
