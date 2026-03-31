"use client";
import { motion } from "framer-motion";

type OrbColor = "violet" | "cyan" | "rose" | "amber";

const ORB_COLORS: Record<OrbColor, string> = {
  violet: "rgba(139,92,246,0.15)",
  cyan:   "rgba(6,182,212,0.12)",
  rose:   "rgba(244,63,94,0.10)",
  amber:  "rgba(251,191,36,0.08)",
};

interface FloatingOrbProps {
  delay?:  number;
  size?:   number;
  color?:  OrbColor;
  top?:    string;
  left?:   string;
  right?:  string;
  bottom?: string;
}

export function FloatingOrb({
  delay = 0,
  size = 300,
  color = "violet",
  top,
  left,
  right,
  bottom,
}: FloatingOrbProps) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${ORB_COLORS[color]} 0%, transparent 70%)`,
        top,
        left,
        right,
        bottom,
      }}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 8 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}
