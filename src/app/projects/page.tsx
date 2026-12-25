import type { Metadata } from "next";
import PortfolioShell from "../components/PortfolioShell";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — Kashif Ahmead",
  description:
    "Pinned GitHub repositories and engineering systems built by Kashif Ahmead, including Nexus v4.0.0, College-Wise, Custom-Homepage, and Custom-Desktop-Wallpaper.",
};

export default function ProjectsPage() {
  return (
    <PortfolioShell>
      <ProjectsClient />
    </PortfolioShell>
  );
}
