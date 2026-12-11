import type { Metadata } from "next";
import ProjectGrid from "@/components/projectsPage/ProjectGrid";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main id="main-content" className="site-shell inner-page">
      <header className="page-heading">
        <p className="eyebrow"><span /> Portfolio</p>
        <h1>Projects.</h1>
        <p>Explore the products I&apos;ve built, the problems they solve, and the technology behind them.</p>
      </header>
      <ProjectGrid />
    </main>
  );
}
