"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index:   number;
}

/** Mini mock browser chrome (traffic lights + URL bar) */
function BrowserChrome({ accent }: { accent: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white/[0.04] border-b border-white/5">
      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"   />
      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-green-500/70"  />
      <div
        className="flex-1 mx-2 px-3 py-0.5 rounded text-[10px] text-gray-500 truncate"
        style={{ background: `${accent}10`, border: `1px solid ${accent}15` }}
      >
        localhost:3000
      </div>
    </div>
  );
}

/** Image preview block — used by both featured + regular cards */
function ProjectImagePreview({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl overflow-hidden border border-white/5", className)}>
      <BrowserChrome accent={project.accent} />
      <div className="relative w-full aspect-video bg-white/[0.02]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          /* Gradient fallback */
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center bg-gradient-to-br opacity-20",
              project.gradient
            )}
          >
            <span className="text-5xl">{project.emoji}</span>
          </div>
        )}
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative group rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] cursor-pointer",
        project.featured && "md:col-span-2"
      )}
    >
      {/* Hover radial glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(600px at 50% 0%, ${project.accent}15, transparent 70%)` }}
      />

      {/* Top accent bar */}
      <div className={cn("h-1 w-full bg-gradient-to-r", project.gradient)} />

      {project.featured ? (
        /* ── FEATURED: two-column layout (info left, image right) ── */
        <div className="p-8 flex flex-col md:flex-row gap-8 items-start">
          {/* Left: info + tags + stats */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <motion.span
                  className="text-4xl"
                  animate={hovered ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {project.emoji}
                </motion.span>
                <div>
                  <h3
                    className="text-white font-bold text-xl leading-tight"
                    style={{ fontFamily: "var(--font-syne, Syne, sans-serif)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{project.subtitle}</p>
                </div>
              </div>

              {/* Action icons */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.a
                  href={project.github}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  aria-label={`${project.title} on GitHub`}
                >
                  <FiGithub size={16} />
                </motion.a>
                <motion.a
                  href={project.live}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  aria-label={`${project.title} live demo`}
                >
                  <FiExternalLink size={16} />
                </motion.a>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-medium"
                  style={{
                    background: `${project.accent}10`,
                    border:     `1px solid ${project.accent}20`,
                    color:       project.accent,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats (horizontal for featured) */}
            <div className="flex flex-wrap gap-3">
              {project.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 + i * 0.08 + 0.3 }}
                  className="rounded-2xl px-4 py-3 border border-white/5 text-center"
                  style={{ background: `${project.accent}08` }}
                >
                  <div
                    className="text-xl font-black mb-0.5"
                    style={{ fontFamily: "var(--font-syne, Syne, sans-serif)", color: project.accent }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: image preview */}
          <div className="w-full md:w-[45%] shrink-0">
            <ProjectImagePreview project={project} />
          </div>
        </div>
      ) : (
        /* ── REGULAR: image strip on top, content below ── */
        <div>
          <div className="px-5 pt-5">
            <ProjectImagePreview project={project} />
          </div>

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <motion.span
                  className="text-3xl"
                  animate={hovered ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {project.emoji}
                </motion.span>
                <div>
                  <h3
                    className="text-white font-bold text-lg leading-tight"
                    style={{ fontFamily: "var(--font-syne, Syne, sans-serif)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-xs">{project.subtitle}</p>
                </div>
              </div>

              {/* Action icons */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.a
                  href={project.github}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  aria-label={`${project.title} on GitHub`}
                >
                  <FiGithub size={16} />
                </motion.a>
                <motion.a
                  href={project.live}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  aria-label={`${project.title} live demo`}
                >
                  <FiExternalLink size={16} />
                </motion.a>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-medium"
                  style={{
                    background: `${project.accent}10`,
                    border:     `1px solid ${project.accent}20`,
                    color:       project.accent,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-3">
              {project.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 + i * 0.08 + 0.3 }}
                  className="rounded-2xl p-4 border border-white/5 text-center"
                  style={{ background: `${project.accent}08` }}
                >
                  <div
                    className="text-2xl font-black mb-1"
                    style={{ fontFamily: "var(--font-syne, Syne, sans-serif)", color: project.accent }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
