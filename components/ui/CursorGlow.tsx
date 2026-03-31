"use client";
import { motion } from "framer-motion";
import { useSpringCursor } from "@/lib/hooks";

export function CursorGlow() {
  const { x, y } = useSpringCursor(200, 200);
  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-0 w-[400px] h-[400px] rounded-full"
      style={{
        x,
        y,
        background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
      }}
    />
  );
}
