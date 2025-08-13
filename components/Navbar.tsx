"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/useScroll";
import {
  Menu,
  X,
  TestTubeDiagonal,
  Users,
  AlertTriangle,
  Lightbulb,
  Code,
  Play,
} from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { id: "team", label: "Team", icon: Users },
  { id: "hero", label: "POTS", icon: TestTubeDiagonal },
  { id: "problem", label: "Problem", icon: AlertTriangle },
  { id: "solution", label: "Solution", icon: Lightbulb },
  { id: "tech-stack", label: "Tech Stack", icon: Code },
  { id: "demo", label: "Demo", icon: Play },
];

export default function FloatingNav() {
  const activeSection = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -50;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false);
    }
  };

  // Desktop Navigation
  if (!isMobile) {
    return (
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed flex justify-center transform z-40 bg-[#03203d]/90 backdrop-blur-md rounded-b-2xl shadow-lg border border-[#03203d]/50 w-full py-2"
      >
        <div className="flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 whitespace-nowrap ${
                activeSection === item.id
                  ? "text-white underline-offset-4 underline"
                  : "text-blue"
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute inset-0 bg-gradient-to-r from-orange to-blue rounded-xl"
                  transition={{ duration: 0.3 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <item.icon className="w-4 h-4" />
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </motion.nav>
    );
  }

  // Mobile Navigation (Simplified)
  return (
    <>
      {/* Simple Hamburger Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-6 right-6 z-50 w-12 h-12 rounded-xl shadow-lg transition-all duration-200 ${
          isOpen ? "bg-red-500" : "bg-gradient-to-r from-orange to-blue"
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white mx-auto" />
        ) : (
          <Menu className="w-5 h-5 text-white mx-auto" />
        )}
      </motion.button>

      {/* Simple Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Menu Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-45 flex items-center justify-center p-6"
            >
              <div className="grid grid-cols-2 gap-3 max-w-xs w-full">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: index * 0.05 },
                      }}
                      exit={{ opacity: 0, y: 20 }}
                      onClick={() => scrollToSection(item.id)}
                      className={`p-4 rounded-2xl backdrop-blur-md transition-all duration-200 ${
                        isActive
                          ? "bg-orange/20 border border-orange"
                          : "bg-gray-900/80 border border-gray-700 hover:border-orange/50"
                      }`}
                    >
                      <div className="text-center space-y-2">
                        <div
                          className={`w-8 h-8 mx-auto rounded-lg flex items-center justify-center ${
                            isActive ? "bg-orange" : "bg-gray-700"
                          }`}
                        >
                          <item.icon
                            className={`w-4 h-4 ${
                              isActive ? "text-white" : "text-gray-100"
                            }`}
                          />
                        </div>

                        <h3
                          className={`text-xs font-medium ${
                            isActive ? "text-orange" : "text-white"
                          }`}
                        >
                          {item.label}
                        </h3>
                      </div>

                      {/* Simple active indicator */}
                      {isActive && (
                        <div className="absolute top-2 right-2 w-2 h-2 bg-orange rounded-full" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
