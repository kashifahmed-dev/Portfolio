import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProjectsClient from "./projects/ProjectsClient";
import StackSection from "./components/StackSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsClient />
        <StackSection />
      </main>
    </>
  );
}
