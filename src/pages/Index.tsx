import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import RippleBackground from "@/components/visual/RippleBackground";
import HomeSection from "@/components/sections/HomeSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen overflow-x-hidden">
          <RippleBackground />
          <Navbar />
          <main className="overflow-x-hidden">
            <HomeSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExpertiseSection />
            <AchievementsSection />
            <ExperienceSection />
            <ContactSection />
          </main>
        </div>
      )}
    </>
  );
};

export default Index;
