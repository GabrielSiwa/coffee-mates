"use client";

import { useState } from "react";
import FloatingNav from "@/components/Navbar";

// Import your existing components
import TeamSection from "@/components/Pots/Team";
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
      <TeamSection />

      {/* Project-specific content */}
      {currentProject === "pots" && (
        <>
          <section id="hero">{/* Your existing POTS hero content */}</section>
          <section id="problem">
            {/* Your existing POTS problem content */}
          </section>
          <section id="solution">
            {/* Your existing POTS solution content */}
          </section>
          <section id="tech-stack">
            {/* Your existing POTS tech stack */}
          </section>
          <DemoSection />
        </>
      )}

      {currentProject === "eyemo" && (
        <>
          <EyemoHero />
          <EyemoProblem />
          <EyemoSolution />
          <EyemoTechStack />
          <EyemoDemo />
          <EyemoTeam />
          <EyemoFooter />
        </>
      )}
    </>
  );
}
