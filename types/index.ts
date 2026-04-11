import type { IconType } from "react-icons";

export interface ProjectStat {
  label: string;
  value: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  gradient: string;
  accent: string;
  stats: ProjectStat[];
  github: string;
  live: string;
  featured: boolean;
  emoji: string;
  image?: string;
}

export interface Skill {
  icon: IconType;
  name: string;
  color: string;
  level: number;
}

export interface SkillIcon {
  icon: IconType;
  name: string;
  color: string;
}

export interface ServiceCard {
  icon: IconType;
  title: string;
  description: string;
}

export interface ContactLink {
  icon: IconType;
  label: string;
  value: string;
  href: string;
  color: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}
