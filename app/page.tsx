import TeamSection from "@/components/Team";
import HeroSection from "@/components/Hero";
import ProblemSection from "@/components/Problem-Enhanced";
import SolutionSection from "@/components/Solution";
import UseCaseSection from "@/components/UseCase";
import TechStackSection from "@/components/TechStack";
import DemoSection from "@/components/Demo";
import RoadmapSection from "@/components/Roadmap";
import Footer from "@/components/Footer";
import FloatingNav from "@/components/FloatingNav";
import ScrollToTop from "@/components/ScrollToTop";

export default function Page() {
  return (
    <>
      <FloatingNav />
      <main className="min-h-screen bg-black text-white">
        {/* Section: Team */}
        <TeamSection />
        {/* Section: Hero */}
        <HeroSection />
        {/* <ProblemStatement /> */}
        <ProblemSection />
        {/* <Solution /> */}
        <SolutionSection />

        {/* <UseCaseDiagram /> */}
        {/* <UseCaseSection /> */}
        {/* <TechStack /> */}
        <TechStackSection />
        {/* <Demo /> */}
        <DemoSection />
        {/* <Roadmap /> */}
        {/* <RoadmapSection /> */}
        {/* <Footer /> */}
        <Footer />
      </main>
      <ScrollToTop />
    </>
  );
}
