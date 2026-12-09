"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

export type ThemeSetting = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  /** The user's explicit setting: light | dark | system */
  theme: ThemeSetting;
  /** What's actually applied to the page after resolving "system" */
  resolvedTheme: ResolvedTheme;
  /** True while the reload black-and-white preview animation is playing */
  isIntroAnimating: boolean;
  /** Cycles light → dark → system → light */
  cycle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: "light",
  isIntroAnimating: false,
  cycle: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function getSystemPref(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyResolved(resolved: ResolvedTheme) {
  const root = document.documentElement;
  if (resolved === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

const CYCLE: ThemeSetting[] = ["light", "dark", "system"];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeSetting>("system");
  const [systemPref, setSystemPref] = useState<ResolvedTheme>("light");
  const [mounted, setMounted] = useState(false);
  const [isIntroAnimating, setIsIntroAnimating] = useState(false);

  // Refs so cycle() always reads the latest values — avoids stale closures
  const themeRef = useRef<ThemeSetting>("system");
  const systemPrefRef = useRef<ResolvedTheme>("light");
  const introTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemPref : theme;

  function clearIntroTimers() {
    for (const id of introTimersRef.current) {
      clearTimeout(id);
    }
    introTimersRef.current = [];
  }

  // Boot: runs once on first visit or browser reload (never on client-side route navigation)
  useEffect(() => {
    const stored = localStorage.getItem("theme") as ThemeSetting | null;
    const sysPref = getSystemPref();
    systemPrefRef.current = sysPref;
    setSystemPref(sysPref);

    const targetTheme: ThemeSetting = stored && CYCLE.includes(stored) ? stored : "system";
    const targetResolved: ResolvedTheme = targetTheme === "system" ? sysPref : targetTheme;
    const oppositeTheme: ResolvedTheme = targetResolved === "dark" ? "light" : "dark";

    // 1) Start in the user's resolved theme (e.g. black/dark or white/light) for 3 seconds
    themeRef.current = targetTheme;
    setTheme(targetTheme);
    applyResolved(targetResolved);
    setIsIntroAnimating(false);
    setMounted(true);

    // 2) After 3s, animate theme button + switch to opposite theme (white if dark, black if light)
    const t1 = setTimeout(() => {
      const root = document.documentElement;
      root.classList.add("theme-switching");
      setIsIntroAnimating(true);
      themeRef.current = oppositeTheme;
      setTheme(oppositeTheme);
      applyResolved(oppositeTheme);
    }, 3000);

    // 3) After 1s in the opposite theme (at 4s), switch back to system/target theme and save in localStorage
    const t2 = setTimeout(() => {
      const root = document.documentElement;
      root.classList.add("theme-switching");
      themeRef.current = targetTheme;
      setTheme(targetTheme);
      applyResolved(targetResolved);
      localStorage.setItem("theme", targetTheme);
    }, 4000);

    // 4) Clear transition class & button highlight after settling
    const t3 = setTimeout(() => {
      document.documentElement.classList.remove("theme-switching");
      setIsIntroAnimating(false);
    }, 4450);

    introTimersRef.current = [t1, t2, t3];

    // Keep system pref in sync while user is on "system" setting
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      const next: ResolvedTheme = e.matches ? "dark" : "light";
      systemPrefRef.current = next;
      setSystemPref(next);
      if (localStorage.getItem("theme") === "system") {
        document.documentElement.classList.add("theme-switching");
        applyResolved(next);
        setTimeout(() => document.documentElement.classList.remove("theme-switching"), 400);
      }
    };
    mq.addEventListener("change", handler);
    return () => {
      clearIntroTimers();
      mq.removeEventListener("change", handler);
    };
  }, []);

  function cycle() {
    clearIntroTimers();
    setIsIntroAnimating(false);

    const root = document.documentElement;
    root.classList.add("theme-switching");
    const current = themeRef.current;
    const next = CYCLE[(CYCLE.indexOf(current) + 1) % CYCLE.length];
    const resolved: ResolvedTheme = next === "system" ? systemPrefRef.current : next;
    themeRef.current = next;
    setTheme(next);
    applyResolved(resolved);
    localStorage.setItem("theme", next);
    setTimeout(() => root.classList.remove("theme-switching"), 400);
  }

  if (!mounted) {
    return (
      <ThemeContext.Provider value={{ theme, resolvedTheme, isIntroAnimating, cycle }}>
        <div style={{ visibility: "hidden" }}>{children}</div>
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, isIntroAnimating, cycle }}>
      {children}
    </ThemeContext.Provider>
  );
}
