import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ContactSection from "../components/ContactSection";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — Kashif Ahmead",
  description:
    "Pinned GitHub repositories and engineering systems built by Kashif Ahmead, including Nexus v4.0.0, College-Wise, Custom-Homepage, and Custom-Desktop-Wallpaper.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <ProjectsClient standalone />
        <ContactSection />
      </main>
    </>
  );
}
