"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail } from "react-icons/fi";
import { FloatingOrb, SectionBadge } from "@/components/ui";
import { Footer } from "@/components/layout";
import { CONTACT_LINKS } from "@/data";

export function ContactSection() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="contact" className="relative pt-32 pb-8 px-6 overflow-hidden">
      <FloatingOrb size={600} color="violet" top="0%" left="50%" delay={0} />

      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <SectionBadge icon={FiMail}>Get in Touch</SectionBadge>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight sm:tracking-tighter mb-6"
          style={{ fontFamily: "var(--font-syne, Syne, sans-serif)" }}
        >
          Let&apos;s Build
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #a855f7, #6366f1, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Together
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-12"
        >
          Punya project yang menarik? Saya selalu terbuka untuk kolaborasi dan peluang baru.
          Mari wujudkan ide Anda menjadi kenyataan.
        </motion.p>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="grid sm:grid-cols-3 gap-4 mb-12"
        >
          {CONTACT_LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 + i * 0.08 }}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all"
              whileHover={{ scale: 1.04, y: -4 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${link.color}15`, border: `1px solid ${link.color}25` }}
              >
                <link.icon size={20} style={{ color: link.color }} />
              </div>
              <div>
                <div className="text-gray-500 text-xs mb-0.5">{link.label}</div>
                <div className="text-white text-sm font-medium">{link.value}</div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.a
          href="mailto:andikaananda63@gmail.com"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:from-violet-500 hover:to-indigo-500 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <FiMail size={20} />
          Send a Message
        </motion.a>
      </div>

      <Footer />
    </section>
  );
}
