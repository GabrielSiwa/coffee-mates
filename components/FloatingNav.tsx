"use client";

import { motion } from "framer-motion";
import { useActiveSection } from "@/hooks/useScroll";

const navItems = [
  { id: "team", label: "Team" },
  { id: "hero", label: "POTS" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  //   { id: "use-case", label: "Use Case" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "demo", label: "Demo" },
];

export default function FloatingNav() {
  const activeSection = useActiveSection();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-40 bg-gray-900/90 backdrop-blur-md rounded-full shadow-lg border border-gray-800 px-6 py-3"
    >
      <div className="flex items-center space-x-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`relative px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              activeSection === item.id
                ? "text-gray-200 hover:text-white"
                : "text-[#204A87]"
            }`}
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="activeSection"
                className="absolute inset-0 bg-[#204A87]/20 rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
