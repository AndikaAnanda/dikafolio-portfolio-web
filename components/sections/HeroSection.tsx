"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowDown, FiLayers, FiMail } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import { FloatingOrb } from "@/components/ui";
import { HERO_STATS } from "@/data";
import { scrollToSection } from "@/lib/utils";

export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y       = useTransform(scrollYProgress, [0, 0.3], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32"
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <FloatingOrb size={500} color="violet" top="10%"    left="-10%" delay={0} />
      <FloatingOrb size={400} color="cyan"   top="50%"    right="-5%" delay={2} />
      <FloatingOrb size={300} color="rose"   bottom="10%" left="30%"  delay={4} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 text-center pb-40"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-8"
        >
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <HiSparkles size={14} className="text-violet-400" />
          </motion.span>
          Available for new projects
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </motion.div>

        {/* Headline — three lines with staggered reveal */}
        {(["Andika", "Ananda"] as const).map((word, i) => (
          <div key={word} className="overflow-hidden mb-2 uppercase">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.15 }}
            >
              {word === "Ananda" ? (
                <span
                  className="block text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tight sm:tracking-tighter"
                  style={{
                    fontFamily: "var(--font-syne, Syne, sans-serif)",
                    background: "linear-gradient(135deg, #a855f7, #6366f1, #06b6d4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {word}
                </span>
              ) : (
                <h1
                  className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tight sm:tracking-tighter"
                  style={{ fontFamily: "var(--font-syne, Syne, sans-serif)", lineHeight: 1.05 }}
                >
                  {word}
                </h1>
              )}
            </motion.div>
          </div>
        ))}

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed px-2"
        >
          Seorang Full-Stack Developer dengan{" "}
          <span className="text-white font-medium">2+ tahun pengalaman</span> membangun
          produk digital yang scalable, performant, dan indah secara visual.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={() => scrollToSection("projects")}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-violet-600 text-white font-semibold text-base overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.span
              className="absolute inset-0 bg-violet-400/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.4 }}
            />
            <FiLayers size={18} />
            View My Work
          </motion.button>

          <motion.a
            href="mailto:hello@devfolio.com"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/10 text-gray-300 hover:text-white hover:border-white/20 font-semibold text-base transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <FiMail size={18} />
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl font-black text-white mb-1"
                style={{ fontFamily: "var(--font-syne, Syne, sans-serif)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
