import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import NexusSection from "./components/NexusSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <NexusSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
