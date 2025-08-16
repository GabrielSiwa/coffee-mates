"use client";

import { useState } from "react";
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

type ProjectKey = "pots" | "eyemo";

export default function Home() {
  const [currentProject, setCurrentProject] = useState<ProjectKey>("eyemo");

  return (
    <>
      <FloatingNav
        currentProject={currentProject}
        onProjectChange={setCurrentProject}
      />

      {/* Shared sections that appear in both projects */}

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
