"use client";

import { motion } from "framer-motion";
import {
  MODE_TRANSITION_COVER_MS,
  MODE_TRANSITION_REVEAL_MS,
  useMode,
} from "@/lib/context/ModeContext";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ModeTransitionOverlay() {
  const { transitionPhase } = useMode();
  const reduced = useReducedMotion();

  if (reduced || !transitionPhase) return null;

  const covering = transitionPhase === "cover";

  return (
    <motion.div className="fixed inset-0 z-[100] pointer-events-auto" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-accent"
        initial={{ clipPath: "circle(0% at 90% 24px)" }}
        animate={{
          clipPath: covering
            ? "circle(150% at 90% 24px)"
            : "circle(0% at 90% 24px)",
          transition: {
            duration: (covering ? MODE_TRANSITION_COVER_MS : MODE_TRANSITION_REVEAL_MS) / 1000,
            ease,
          },
        }}
      />
    </motion.div>
  );
}
