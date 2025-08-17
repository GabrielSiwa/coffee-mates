"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/useScroll";
import { useRouter } from "next/navigation";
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
  Home,
  ChevronDown,
  Coffee,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect } from "react";

// Project configurations
const projects = {
  pots: {
    name: "POTS",
    icon: TestTubeDiagonal,
    color: "bg-orange-500",
    navItems: [
      { id: "team", label: "Team", icon: Users },
      { id: "hero", label: "Overview", icon: TestTubeDiagonal },
      { id: "problem", label: "Problem", icon: AlertTriangle },
      { id: "solution", label: "Solution", icon: Lightbulb },
      { id: "tech-stack", label: "Tech Stack", icon: Code },
      { id: "demo", label: "Demo", icon: Play },
    ],
  },
  eyemo: {
    name: "EyeMo",
    icon: Eye,
    color: "bg-eyemo",
    navItems: [
      { id: "hero", label: "Home", icon: Eye },
      { id: "team", label: "Team", icon: Users },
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
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const router = useRouter();

  const safeCurrentProject: ProjectKey = currentProject || "pots";
  const currentNavItems = projects[safeCurrentProject].navItems;
  const currentProjectData = projects[safeCurrentProject];

  // Get all project keys
  const projectKeys = Object.keys(projects) as ProjectKey[];
  const hasMultipleProjects = projectKeys.length > 2;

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

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        const currentScrollY = window.scrollY;

        // Show navbar when scrolling up, hide when scrolling down
        if (currentScrollY < lastScrollY || currentScrollY < 100) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }

        setLastScrollY(currentScrollY);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar);
      return () => window.removeEventListener("scroll", controlNavbar);
    }
  }, [lastScrollY]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80;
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
    // Always scroll to top when switching projects
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Toggle between projects (for 2 projects only)
  const toggleProject = () => {
    const otherProject = safeCurrentProject === "pots" ? "eyemo" : "pots";
    handleProjectChange(otherProject);
  };

  const goHome = () => {
    router.push("/");
    setIsOpen(false);
    // Always scroll to top when going home
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Desktop Navigation
  if (!isMobile) {
    const CurrentProjectIcon = currentProjectData.icon;

    return (
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-lg border-b border-gray-700/50 transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Home */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={goHome}
              className="flex items-center gap-3 text-white hover:text-gray-300 transition-all duration-200"
            >
              <div
                className={`w-8 h-8 rounded-lg ${currentProjectData.color} flex items-center justify-center`}
              >
                <Coffee className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl">Coffee Mates</span>
            </motion.button>

            <div className="flex items-center gap-6">
              {/* Project Selector */}
              <div className="relative">
                {hasMultipleProjects ? (
                  // Show dropdown for 3+ projects
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setShowProjectDropdown(!showProjectDropdown)
                      }
                      className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full ${currentProjectData.color} text-white shadow-lg transition-all duration-200`}
                    >
                      <RefreshCw className="w-4 h-4" />
                      Switch Project
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          showProjectDropdown ? "rotate-180" : ""
                        }`}
                      />
                    </motion.button>

                    {/* Project Dropdown */}
                    <AnimatePresence>
                      {showProjectDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 bg-gray-800 rounded-xl shadow-xl border border-gray-700 overflow-hidden min-w-[180px] z-50"
                        >
                          {Object.entries(projects).map(([key, project]) => {
                            const ProjectIcon = project.icon;
                            const isSelected = safeCurrentProject === key;

                            return (
                              <motion.button
                                key={key}
                                whileHover={{ x: 5 }}
                                onClick={() =>
                                  handleProjectChange(key as ProjectKey)
                                }
                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 ${
                                  isSelected
                                    ? `${project.color} text-white`
                                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                                }`}
                              >
                                <ProjectIcon className="w-4 h-4" />
                                <span className="font-medium">
                                  {project.name}
                                </span>
                                {isSelected && (
                                  <div className="ml-auto w-2 h-2 rounded-full bg-white" />
                                )}
                              </motion.button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  // Simple toggle button for 2 projects
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleProject}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full ${currentProjectData.color} text-white shadow-lg transition-all duration-200`}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Switch to {safeCurrentProject === "pots" ? "EyeMo" : "POTS"}
                  </motion.button>
                )}
              </div>

              {/* Navigation Items */}
              <div className="flex items-center gap-2">
                {currentNavItems.map((item) => {
                  const ItemIcon = item.icon;
                  const isActive = activeSection === item.id;

                  return (
                    <motion.button
                      key={item.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection(item.id)}
                      className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                        isActive
                          ? "text-white shadow-lg"
                          : "text-gray-300 hover:text-white hover:bg-gray-800/50"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId={`activeSection-${currentProject}`}
                          className={`absolute inset-0 ${currentProjectData.color} rounded-lg shadow-lg`}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        <ItemIcon className="w-4 h-4" />
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.nav>
    );
  }

  // Mobile Navigation
  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed ${
          safeCurrentProject === "eyemo" ? "top-4 left-4" : "top-4 right-4"
        } z-50 w-14 h-14 rounded-full shadow-xl transition-all duration-300 ${
          isOpen ? "bg-red-500 rotate-90" : currentProjectData.color
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white mx-auto" />
        ) : (
          <Menu className="w-6 h-6 text-white mx-auto" />
        )}
      </motion.button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 bg-gray-900 shadow-2xl border-l border-gray-700"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 pt-20">
                {/* Project Selector */}
                <div className="mb-6">
                  {hasMultipleProjects ? (
                    <>
                      <p className="text-gray-400 text-sm mb-3">
                        Switch Project
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(projects).map(([key, project]) => {
                          const ProjectIcon = project.icon;
                          const isSelected = safeCurrentProject === key;

                          return (
                            <motion.button
                              key={key}
                              whileTap={{ scale: 0.95 }}
                              onClick={() =>
                                handleProjectChange(key as ProjectKey)
                              }
                              className={`p-3 rounded-lg text-center transition-all duration-200 ${
                                isSelected
                                  ? `${project.color} text-white shadow-lg`
                                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                              }`}
                            >
                              <ProjectIcon className="w-6 h-6 mx-auto mb-1" />
                              <span className="text-xs font-medium">
                                {project.name}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    // Simple toggle button for mobile
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleProject}
                      className={`w-full p-4 rounded-lg text-center transition-all duration-200 ${currentProjectData.color} text-white shadow-lg`}
                    >
                      <RefreshCw className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-sm font-medium">
                        Switch to{" "}
                        {safeCurrentProject === "pots" ? "EyeMo" : "POTS"}
                      </span>
                    </motion.button>
                  )}
                </div>

                {/* Navigation Items */}
                <div className="space-y-2">
                  {currentNavItems.map((item) => {
                    const ItemIcon = item.icon;
                    const isActive = activeSection === item.id;

                    return (
                      <motion.button
                        key={item.id}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-all duration-200 ${
                          isActive
                            ? `${currentProjectData.color} text-white shadow-lg`
                            : "text-gray-300 hover:bg-gray-800 hover:text-white"
                        }`}
                      >
                        <ItemIcon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Home Button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goHome}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-800 hover:text-white mt-6 border-t border-gray-700 pt-6"
                >
                  <Home className="w-5 h-5" />
                  <span className="font-medium">Home</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
