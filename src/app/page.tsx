import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProjectsClient from "./projects/ProjectsClient";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsClient />
      </main>
    </>
  );
}
