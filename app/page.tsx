"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Eye, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import FloatingNav from "@/components/Navbar";

// POTS
import POTSTeamSection from "@/components/Pots/Team";
import POTSProblemSection from "@/components/Pots/Problem";
import POTSSolutionSection from "@/components/Pots/Solution";
import POTSTechStackSection from "@/components/Pots/TechStack";
import POTSHeroSection from "@/components/Pots/Hero";
import POTSDemoSection from "@/components/Pots/Demo";
import POTSFooter from "@/components/Pots/Footer";
// EyeMo
import EyemoHero from "@/components/EyeMo/Hero";
import EyemoProblem from "@/components/EyeMo/Problem";
import EyemoSolution from "@/components/EyeMo/Solution";
import EyemoTechStack from "@/components/EyeMo/TechStack";
import EyemoDemo from "@/components/EyeMo/Demo";
import EyemoTeam from "@/components/EyeMo/Team";
import EyemoFooter from "@/components/EyeMo/Footer";

type ProjectKey = "pots" | "eyemo" | null;

export default function Home() {
  const [currentProject, setCurrentProject] = useState<ProjectKey>(null);

  // If no project selected, show selection screen
  if (currentProject === null) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <h1 className="text-4xl md:text-6xl font-black text-[#ff6b35]">
                Coffee
                <span className="text-[#0d8043]"> Mates </span>
              </h1>
            </div>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Choose a project to explore our innovative solutions
            </p>
          </motion.div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* POTS Card */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => setCurrentProject("pots")}
              className="bg-[#03203d] p-8 rounded-2xl shadow-2xl cursor-pointer group border border-[#ff6b35]/20 hover:border-[#ff6b35]/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#ff6b35] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Package className="w-8 h-8 text-white" />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                POTS
              </h2>
              <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
                Pharmacy Order Tracking System revolutionizing medication order
                management with real-time tracking, multi-role authentication,
                and seamless workflows.
              </p>

              <div className="flex items-center justify-center gap-2 text-[#ff6b35] font-semibold group-hover:gap-4 transition-all duration-300">
                <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                <span>Explore POTS</span>
              </div>
            </motion.div>

            {/* EyeMo Card */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => setCurrentProject("eyemo")}
              className="bg-gray-800 p-8 rounded-2xl shadow-2xl cursor-pointer group border border-[#0d8043]/20 hover:border-[#0d8043]/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#0d8043] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 text-white" />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                EyeMo
              </h2>
              <p className="text-gray-300 text-base md:text-lg mb-6 leading-relaxed">
                Empowering visual accessibility through tap-activated voice
                commands, AI-powered text reading, scene description, and
                location awareness.
              </p>

              <div className="flex items-center justify-center gap-2 text-[#0d8043] font-semibold group-hover:gap-4 transition-all duration-300">
                <span>Explore EyeMo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </motion.div>
          </div>

          {/* Footer Note */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-500 text-sm mt-12"
          >
            Click on any project to explore detailed features, demos, and
            technical insights
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <>
      <FloatingNav
        currentProject={currentProject}
        onProjectChange={setCurrentProject}
      />

      {/* Project-specific content */}
      {currentProject === "pots" && (
        <>
          <POTSTeamSection />
          <POTSHeroSection />
          <POTSProblemSection />
          <POTSSolutionSection />
          <POTSTechStackSection />
          <POTSDemoSection />
          <POTSFooter />
        </>
      )}

      {currentProject === "eyemo" && (
        <>
          <EyemoHero />
          <EyemoTeam />
          <EyemoProblem />
          <EyemoSolution />
          <EyemoTechStack />
          <EyemoDemo />
          <EyemoFooter />
        </>
      )}
    </>
  );
}
