"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

function readTheme(): Theme {
  const stored = localStorage.getItem("theme") as Theme | null;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return stored ?? (prefersDark ? "dark" : "light");
}

function subscribe() {
  document.documentElement.setAttribute("data-theme", readTheme());
  return () => {};
}

function getServerSnapshot(): Theme {
  return "dark";
}

export function useTheme() {
  const detectedTheme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);
  const [override, setOverride] = useState<Theme | null>(null);
  const theme = override ?? detectedTheme;

  const toggle = useCallback(() => {
    setOverride((prev) => {
      const current = prev ?? readTheme();
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      return next;
    });
  }, []);

  return { theme, toggle };
}
