"use client";
import { motion } from "framer-motion";
import { FiCode, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const SOCIAL = [
  { icon: FiGithub,   label: "GitHub", link: "https://github.com/AndikaAnanda"   },
  { icon: FiLinkedin, label: "LinkedIn", link: "https://linkedin.com/in/andika-ananda" },
  { icon: FiTwitter,  label: "Instagram", link: "https://instagram.com/andikananda63"  },
] as const;

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 }}
      className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto px-6"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
          <FiCode size={12} className="text-white" />
        </div>
        <span
          className="text-white text-sm"
          style={{ fontFamily: "var(--font-syne, Syne, sans-serif)", fontWeight: 700 }}
        >
          dika<span className="text-violet-400">.</span>folio
        </span>
      </div>

      <p className="text-gray-600 text-sm">
        &copy; {new Date().getFullYear()}. dikafolio. Crafted with &#10084;&#65039; and lots of matcha.
      </p>

      {/* Social */}
      <div className="flex items-center gap-3">
        {SOCIAL.map(({ icon: Icon, label, link }) => (
          <motion.a
            key={label}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-gray-600 hover:text-white hover:bg-white/5 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={label}
          >
            <Icon size={16} />
          </motion.a>
        ))}
      </div>
    </motion.footer>
  );
}
