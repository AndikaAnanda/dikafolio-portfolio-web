"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCode, FiMail, FiMenu, FiX } from "react-icons/fi";
import { useScrolled } from "@/lib/hooks";
import { scrollToSection } from "@/lib/utils";
import { NAV_ITEMS } from "@/data";

export function Navbar() {
  const scrolled              = useScrolled(50);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active,   setActive]   = useState("");

  const handleNav = (href: string, label: string) => {
    scrollToSection(href.replace("#", ""));
    setActive(label);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "py-3 bg-[#080810]/80 backdrop-blur-xl border-b border-white/5"
            : "py-6",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <motion.div className="flex items-center gap-2 cursor-pointer" whileHover={{ scale: 1.05 }}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <FiCode size={16} className="text-white" />
            </div>
            <span
              className="text-white text-lg tracking-tight"
              style={{ fontFamily: "var(--font-syne, Syne, sans-serif)", fontWeight: 800 }}
            >
              dika<span className="text-violet-400">.</span>folio
            </span>
          </motion.div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <motion.button
                key={item.label}
                onClick={() => handleNav(item.href, item.label)}
                className={[
                  "relative px-4 py-2 text-sm font-medium cursor-pointer rounded-lg transition-colors duration-300",
                  active === item.label ? "text-white" : "text-gray-400 hover:text-white",
                ].join(" ")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {active === item.label && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Hire Me */}
          <div className="hidden md:flex">
            <motion.a
              href="mailto:andikaananda63@gmail.com"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiMail size={14} />
              Hire Me
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <motion.button
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setMenuOpen((v) => !v)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[70px] left-4 right-4 z-40 bg-[#0d0d1a]/95 backdrop-blur-xl rounded-2xl border border-white/10 p-4 md:hidden"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNav(item.href, item.label)}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
