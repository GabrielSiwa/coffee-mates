"use client";

import { useState } from "react";
import FloatingNav from "@/components/Navbar";

// Import your existing components
import POTSTeamSection from "@/components/Pots/Team";
import ProblemSection from "@/components/Pots/Problem";
import SolutionSection from "@/components/Pots/Solution";
import TechStackSection from "@/components/Pots/TechStack";
import HeroSection from "@/components/Pots/Hero";

import DemoSection from "@/components/Pots/Demo";

// // You'll need to create Eyemo versions
import EyemoHero from "@/components/EyeMo/Hero";
import EyemoProblem from "@/components/EyeMo/Problem";
import EyemoSolution from "@/components/EyeMo/Solution";
import EyemoTechStack from "@/components/EyeMo/TechStack";
import EyemoDemo from "@/components/EyeMo/Demo";
import EyemoTeam from "@/components/EyeMo/Team";
import EyemoFooter from "@/components/EyeMo/Footer";

type ProjectKey = "pots" | "eyemo";

export default function Home() {
  const [currentProject, setCurrentProject] = useState<ProjectKey>("pots");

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
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <TechStackSection />
          <DemoSection />
        </>
      )}

      {currentProject === "eyemo" && (
        <>
          <EyemoTeam />
          <EyemoHero />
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
