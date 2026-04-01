"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiLayers } from "react-icons/fi";
import { FloatingOrb, SectionBadge } from "@/components/ui";
import { ProjectCard } from "./ProjectCard";
import { PROJECTS } from "@/data";

export function ProjectsSection() {
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const featured = PROJECTS.filter((p) => p.featured);
  const rest     = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-32 px-6">
      <FloatingOrb size={400} color="violet" top="20%" right="0%" delay={1} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            <SectionBadge icon={FiLayers}>Selected Work</SectionBadge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight sm:tracking-tighter mb-4"
            style={{ fontFamily: "var(--font-syne, Syne, sans-serif)" }}
          >
            Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto"
          >
            Beberapa karya terbaik yang mencerminkan keahlian dalam pengembangan web.
          </motion.p>
        </div>

        {/* Featured grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Rest — 4-col on large screens */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + featured.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
