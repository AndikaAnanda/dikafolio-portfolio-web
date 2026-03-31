"use client";
import { motion } from "framer-motion";
import type { Skill } from "@/types";

interface SkillBarProps {
  skill:     Skill;
  index:     number;
  isInView:  boolean;
}

export function SkillBar({ skill, index, isInView }: SkillBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="flex items-center gap-3 mb-2">
        <skill.icon size={20} style={{ color: skill.color }} />
        <span className="text-gray-300 text-sm font-medium flex-1">{skill.name}</span>
        <span
          className="text-gray-600 text-xs"
          style={{ fontFamily: "var(--font-dm-mono, DM Mono, monospace)" }}
        >
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.05 + 0.3, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})` }}
        />
      </div>
    </motion.div>
  );
}
