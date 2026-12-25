import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import VelocityDivider from "./components/VelocityDivider";
import MetricsStrip from "./components/MetricsStrip";
import ProjectsClient from "./projects/ProjectsClient";
import StackSection from "./components/StackSection";
import DecisionsSection from "./components/DecisionsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <VelocityDivider
          label="Core engineering disciplines"
          velocity={40}
          texts={[
            "FULL-STACK SYSTEMS",
            "NEXT.JS 16 · C# .NET 10 · MCP PROTOCOLS",
          ]}
        />
        <MetricsStrip />
        <ProjectsClient />
        <StackSection />
        <DecisionsSection />
        <VelocityDivider
          label="Engineering principles ribbon"
          velocity={32}
          texts={[
            "SCHEMA TO INTERFACE",
            "SAFETY BEFORE SPEED · CLARITY OVER NOISE",
          ]}
        />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
