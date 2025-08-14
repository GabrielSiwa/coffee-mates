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
  Eye,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";

// Project configurations
const projects = {
  pots: {
    name: "POTS",
    icon: TestTubeDiagonal,
    navItems: [
      { id: "team", label: "Team", icon: Users },
      { id: "hero", label: "POTS", icon: TestTubeDiagonal },
      { id: "problem", label: "Problem", icon: AlertTriangle },
      { id: "solution", label: "Solution", icon: Lightbulb },
      { id: "tech-stack", label: "Tech Stack", icon: Code },
      { id: "demo", label: "Demo", icon: Play },
    ],
  },
  eyemo: {
    name: "Eyemo",
    icon: Eye,
    navItems: [
      { id: "team", label: "Team", icon: Users },
      { id: "hero", label: "Eyemo", icon: Eye },
      { id: "problem", label: "Problem", icon: AlertTriangle },
      { id: "solution", label: "Solution", icon: Lightbulb },
      { id: "tech-stack", label: "Tech Stack", icon: Code },
      { id: "demo", label: "Demo", icon: Play },
    ],
  },
};

type ProjectKey = keyof typeof projects;

interface FloatingNavProps {
  currentProject: ProjectKey;
  onProjectChange: (project: ProjectKey) => void;
}

export default function FloatingNav({
  currentProject,
  onProjectChange,
}: FloatingNavProps) {
  const activeSection = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);

  // Ensure currentProject has a valid value, default to 'pots' if undefined
  const safeCurrentProject: ProjectKey = currentProject || "pots";
  const currentNavItems = projects[safeCurrentProject].navItems;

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

  const handleProjectChange = (project: ProjectKey) => {
    onProjectChange(project);
    setShowProjectDropdown(false);
    setIsOpen(false);
    // Scroll to top when switching projects
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Desktop Navigation
  if (!isMobile) {
    const CurrentProjectIcon = projects[safeCurrentProject].icon;

    return (
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed flex justify-center transform z-40 bg-[#03203d]/90 backdrop-blur-md rounded-b-2xl shadow-lg border border-[#03203d]/50 w-full py-2"
      >
        <div className="flex items-center space-x-1">
          {/* Project Selector */}
          <div className="relative">
            <button
              onClick={() => setShowProjectDropdown(!showProjectDropdown)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 text-white bg-gradient-to-r from-orange to-blue hover:opacity-90"
            >
              <CurrentProjectIcon className="w-4 h-4" />
              {projects[safeCurrentProject].name}
              <ChevronDown
                className={`w-3 h-3 transition-transform ${
                  showProjectDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Project Dropdown */}
            <AnimatePresence>
              {showProjectDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 mt-2 bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden min-w-[140px]"
                >
                  {Object.entries(projects).map(([key, project]) => {
                    const ProjectIcon = project.icon;
                    return (
                      <button
                        key={key}
                        onClick={() => handleProjectChange(key as ProjectKey)}
                        className={`w-full flex items-center gap-2 px-4 py-3 text-sm transition-colors ${
                          safeCurrentProject === key
                            ? "bg-orange/20 text-orange"
                            : "text-gray-300 hover:bg-gray-700 hover:text-white"
                        }`}
                      >
                        <ProjectIcon className="w-4 h-4" />
                        {project.name}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Items */}
          {currentNavItems.map((item) => {
            const ItemIcon = item.icon;
            return (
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
                  <ItemIcon className="w-4 h-4" />
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>
    );
  }

  // Mobile Navigation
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

      {/* Mobile Menu Overlay */}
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

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-45 flex items-center justify-center p-6"
            >
              <div className="max-w-xs w-full space-y-4">
                {/* Project Selector */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {Object.entries(projects).map(([key, project]) => {
                    const ProjectIcon = project.icon;
                    return (
                      <button
                        key={key}
                        onClick={() => handleProjectChange(key as ProjectKey)}
                        className={`p-3 rounded-xl backdrop-blur-md transition-all duration-200 ${
                          safeCurrentProject === key
                            ? "bg-orange/20 border border-orange"
                            : "bg-gray-900/80 border border-gray-700 hover:border-orange/50"
                        }`}
                      >
                        <div className="text-center space-y-1">
                          <div
                            className={`w-6 h-6 mx-auto rounded-lg flex items-center justify-center ${
                              safeCurrentProject === key
                                ? "bg-orange"
                                : "bg-gray-700"
                            }`}
                          >
                            <ProjectIcon
                              className={`w-3 h-3 ${
                                safeCurrentProject === key
                                  ? "text-white"
                                  : "text-gray-300"
                              }`}
                            />
                          </div>
                          <p
                            className={`text-xs font-medium ${
                              safeCurrentProject === key
                                ? "text-orange"
                                : "text-white"
                            }`}
                          >
                            {project.name}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {currentNavItems.map((item, index) => {
                    const isActive = activeSection === item.id;
                    const ItemIcon = item.icon;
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
                            <ItemIcon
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

                        {isActive && (
                          <div className="absolute top-2 right-2 w-2 h-2 bg-orange rounded-full" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
