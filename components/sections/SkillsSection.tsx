"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiZap } from "react-icons/fi";
import { FloatingOrb, SectionBadge } from "@/components/ui";
import { SkillBar } from "./SkillBar";
import { SKILLS, SKILL_ICONS, SERVICE_CARDS } from "@/data";

export function SkillsSection() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <FloatingOrb size={500} color="cyan" bottom="0%" left="0%" delay={0} />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid gap-20 items-center">

          {/* Left — intro + service cards */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
            >
              <SectionBadge icon={FiZap}>Tech Stack</SectionBadge>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight sm:tracking-tighter mb-6"
              style={{ fontFamily: "var(--font-syne, Syne, sans-serif)" }}
            >
              Skills &amp;<br />
              <span
                style={{
                  background: "linear-gradient(135deg, #06b6d4, #6366f1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Expertise
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed mb-8"
            >
              Setiap tools dipilih dengan cermat untuk membangun produk yang tidak hanya berfungsi
              dengan baik, tetapi juga bisa scalable dan maintainable.
            </motion.p>

            {/* Service cards grid */}
            <div className="grid grid-cols-2 gap-4">
              {SERVICE_CARDS.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                >
                  <card.icon size={20} className="text-violet-400 mb-2" />
                  <div className="text-white text-sm font-semibold mb-0.5">{card.title}</div>
                  <div className="text-gray-500 text-xs">{card.description}</div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-20 flex flex-wrap justify-center gap-6"
        >
          {SKILL_ICONS.map((item) => (
            <motion.div
              key={item.name}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all cursor-default"
              whileHover={{ scale: 1.1, y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
              title={item.name}
            >
              <item.icon size={28} style={{ color: item.color }} />
              <span className="text-gray-500 text-xs">{item.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
