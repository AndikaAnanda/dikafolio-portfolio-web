import { CursorGlow } from "@/components/ui";
import { Navbar }      from "@/components/layout";
import {
  HeroSection,
  ProjectsSection,
  SkillsSection,
  ContactSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#080810]">
      {/* Smooth scroll progress bar */}
      <CursorGlow />
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
