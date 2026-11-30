"use client";

import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

type Mode = "dev" | "editor";
type TransitionPhase = "cover" | "reveal" | null;

export const MODE_TRANSITION_COVER_MS = 650;
export const MODE_TRANSITION_REVEAL_MS = 750;

interface ModeContextType {
  mode: Mode;
  switchMode: (target: Mode) => void;
  isTransitioning: boolean;
  transitionPhase: TransitionPhase;
}

const ModeContext = createContext<ModeContextType | null>(null);

export function ModeProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const navigationTimeout = useRef<number | null>(null);

  const transitionPhase: TransitionPhase =
    pendingPath === null ? null : pathname === pendingPath ? "reveal" : "cover";
  const isTransitioning = transitionPhase !== null;
  const mode: Mode = pathname?.startsWith("/dev") ? "dev" : "editor";

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    localStorage.setItem("mode", mode);
  }, [mode]);

  useEffect(() => {
    router.prefetch("/dev");
    router.prefetch("/editor");
  }, [router]);

  useEffect(() => {
    if (!pendingPath || pathname !== pendingPath) return;

    const timeout = window.setTimeout(() => {
      setPendingPath(null);
    }, MODE_TRANSITION_REVEAL_MS + 60);

    return () => window.clearTimeout(timeout);
  }, [pathname, pendingPath]);

  useEffect(() => {
    return () => {
      if (navigationTimeout.current !== null) {
        window.clearTimeout(navigationTimeout.current);
      }
    };
  }, []);

  const switchMode = useCallback(
    (target: Mode) => {
      if (target === mode || isTransitioning) return;

      const targetPath = `/${target}`;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(targetPath);
        return;
      }

      setPendingPath(targetPath);
      navigationTimeout.current = window.setTimeout(() => {
        navigationTimeout.current = null;
        router.push(targetPath);
      }, MODE_TRANSITION_COVER_MS);
    },
    [mode, isTransitioning, router]
  );

  return (
    <ModeContext.Provider value={{ mode, switchMode, isTransitioning, transitionPhase }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within ModeProvider");
  return ctx;
}
