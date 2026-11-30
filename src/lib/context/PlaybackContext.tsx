"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface PlaybackContextType {
  activeId: string | null;
  play: (id: string, element: HTMLElement | null) => void;
  stop: (id?: string) => void;
}

const PlaybackContext = createContext<PlaybackContextType | null>(null);

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeElementRef = useRef<HTMLElement | null>(null);
  const pointerTypeRef = useRef<string | null>(null);

  const play = useCallback((id: string, element: HTMLElement | null) => {
    activeElementRef.current = element;
    setActiveId(id);
  }, []);

  const stop = useCallback((id?: string) => {
    setActiveId((current) => {
      if (id && current !== id) return current;
      activeElementRef.current = null;
      return null;
    });
  }, []);

  useEffect(() => {
    if (!activeId) return;

    const recordPointer = (event: PointerEvent) => {
      pointerTypeRef.current = event.pointerType;
    };

    const handleClick = (event: MouseEvent) => {
      if (pointerTypeRef.current !== "touch") return;

      const active = activeElementRef.current;
      const target = event.target;

      if (active && target instanceof Node && active.contains(target)) return;

      activeElementRef.current = null;
      setActiveId(null);
    };

    document.addEventListener("pointerdown", recordPointer, true);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("pointerdown", recordPointer, true);
      document.removeEventListener("click", handleClick);
    };
  }, [activeId]);

  return (
    <PlaybackContext.Provider value={{ activeId, play, stop }}>
      {children}
    </PlaybackContext.Provider>
  );
}

export function usePlayback() {
  const ctx = useContext(PlaybackContext);
  if (!ctx) throw new Error("usePlayback must be used within PlaybackProvider");
  return ctx;
}
