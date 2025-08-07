"use client";

import { motion } from "framer-motion";
import { useActiveSection } from "@/hooks/useScroll";

const navItems = [
  { id: "team", label: "Team" },
  { id: "hero", label: "POTS" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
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
      className="fixed left-1/2 transform -translate-x-1/2 top-4 z-40 bg-gray-900/90 backdrop-blur-md rounded-full shadow-lg border border-gray-800 px-3 sm:px-6 py-2 sm:py-3 max-w-[95vw] overflow-x-auto"
    >
      <div className="flex items-center space-x-1 sm:space-x-2 min-w-max">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`relative px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 whitespace-nowrap ${
              activeSection === item.id
                ? "text-white hover:text-white"
                : "text- hover:text-orange"
            }`}
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="activeSection"
                className="absolute inset-0 bg-orange/20 rounded-full"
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
