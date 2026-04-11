import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs,
  SiPostgresql, SiMongodb, SiDocker, SiGit,
  SiGo, SiFirebase, SiVercel, SiPrisma,
} from "react-icons/si";
import { FiCode, FiLayers, FiZap, FiStar, FiMail, FiLinkedin, FiGithub } from "react-icons/fi";
import type { Project, Skill, SkillIcon, ServiceCard, ContactLink, StatItem, NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

export const HERO_STATS: StatItem[] = [
  { value: "2+",  label: "Years Exp." },
  { value: "5+", label: "Projects"   },
  { value: "3+", label: "Clients"    },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "UkaiPlus",
    subtitle: "Full-Stack Tryout Platform Website",
    description:
      "Platform tryout yang hadir sebagai solusi untuk persiapan ujian Apoteker bagi mahasiswa farmasi. Memiliki tampilan modern dengan fitur ujian real-time, score, leaderboard, dan sistem pembayaran terintegrasi. Dibangun menggunakan arsitektur microservices.",
    tags: ["React.js", "Go", "PostgreSQL", "Github Actions", "Docker", "Traefik", "Midtrans", "Postman", "ShadCN", "OAuth"],
    gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
    accent: "#a855f7",
    stats: [
      { label: "Users",      value: "50+"  },
      { label: "Orders/day", value: "1+"   },
      { label: "Uptime",     value: "99.9%" },
    ],
    github: "#", live: "https://ukaiplus.com", featured: true, emoji: "🎓", image: "/projects/ukaiplus.jpeg",
  },
  {
    id: 2,
    title: "Magna Tangguh Persada",
    subtitle: "Profile Company Website with CMS",
    description:
      "Website profil perusahaan yang menyediakan informasi mengenai perusahaan, produk, layanan, dan informasi kontak serta portofolio proyek yang telah dikerjakan. Menyediakan CMS untuk update konten.",
    tags: ["Next.js", "SQLite", "StrapiCMS", "TailwindCSS"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-700",
    accent: "#06b6d4",
    stats: [
      { label: "Visitors/day", value: "10+"   },
      { label: "Uptime",     value: "99.9%" },
    ],
    github: "#", live: "https://magnatp.com", featured: true, emoji: "🏢", image: "/projects/magnatp.jpeg",
  },
  {
    id: 3,
    title: "LLDIKTI IX SSO",
    subtitle: "Single Sign On",
    description:
      "Aplikasi Single Sign On untuk LLDIKTI IX. Memiliki fitur login, logout, register, forgot password, reset password, dan verifikasi email. Menyediakan seluruh aplikasi internal LLDIKTI IX.",
    tags: ["React", "ShadCN", "Go", "Microsoft SQL Server", "Docker", "OAuth"],
    gradient: "from-emerald-500 via-teal-600 to-cyan-700",
    accent: "#10b981",
    stats: [
      { label: "Active users", value: "500+" },
      { label: "Latency", value: "<50ms" },
      { label: "Uptime", value: "99.9%" },
    ],
    github: "#", live: "https://sso.lldikti9.id", featured: false, emoji: "🔐", image: "/projects/sso.png",
  },
  {
    id: 4,
    title: "Putri House",
    subtitle: "Website penjualan rumah",
    description:
      "Website penjualan rumah dengan fitur lengkap. Menyediakan informasi mengenai rumah, harga, lokasi, dan informasi kontak serta portofolio telah dikerjakan",
    tags: ["Next.js", "TypeScript", "Vercel", "TailwindCSS"],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    accent: "#f59e0b",
    stats: [
      { label: "Uptime", value: "99.9%" },
    ],
    github: "#", live: "https://leonelcluster.com", featured: false, emoji: "✨", image: "/projects/leonelcluster.jpeg",
  },
];

export const SKILLS: Skill[] = [
  { icon: SiReact,       name: "React",      color: "#61dafb", level: 95 },
  { icon: SiNextdotjs,   name: "Next.js",    color: "#ffffff", level: 92 },
  { icon: SiTypescript,  name: "TypeScript", color: "#3178c6", level: 90 },
  { icon: SiNodedotjs,   name: "Node.js",    color: "#68a063", level: 88 },
  { icon: SiTailwindcss, name: "Tailwind",   color: "#38bdf8", level: 95 },
  { icon: SiGo,          name: "Go",         color: "#007d9c", level: 80 },
  { icon: SiPostgresql,  name: "PostgreSQL", color: "#336791", level: 85 },
  { icon: SiMongodb,     name: "MongoDB",    color: "#47a248", level: 83 },
  { icon: SiDocker,      name: "Docker",     color: "#2496ed", level: 82 },
  { icon: SiFirebase,    name: "Firebase",   color: "#ffca28", level: 80 },
  { icon: SiVercel,      name: "Vercel",     color: "#ffffff", level: 92 },
  { icon: SiGit,         name: "Git",        color: "#f05032", level: 93 },
  { icon: SiPrisma,      name: "Prisma",     color: "#a5b4fc", level: 85 },
];

export const SKILL_ICONS: SkillIcon[] = SKILLS.slice(0, 10).map(
  ({ icon, name, color }) => ({ icon, name, color })
);

export const SERVICE_CARDS: ServiceCard[] = [
  { icon: FiCode,   title: "Frontend Dev",  description: "React, Next.js, UI/UX"   },
  { icon: FiLayers, title: "Backend Dev",   description: "Node.js, APIs, DBs"      },
  { icon: FiZap,    title: "Performance",   description: "Optimization & Speed"    },
  { icon: FiStar,   title: "Architecture",  description: "Scalable systems"        },
];

export const CONTACT_LINKS: ContactLink[] = [
  { icon: FiMail,     label: "Email",    value: "andikaananda63@gmail.com", href: "mailto:andikaananda63@gmail.com", color: "#a855f7" },
  { icon: FiLinkedin, label: "LinkedIn", value: "/in/andika-ananda",       href: "https://linkedin.com/in/andika-ananda",      color: "#0077b5" },
  { icon: FiGithub,   label: "GitHub",   value: "@AndikaAnanda",          href: "https://github.com/AndikaAnanda",        color: "#ffffff" },
];
