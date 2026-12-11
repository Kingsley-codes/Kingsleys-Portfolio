import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectCard from "@/components/projectsPage/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section className="site-shell section-space" id="projects">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> Case studies</p>
          <h2>Selected work.</h2>
        </div>
        <Link href="/projects" className="text-link">All projects <ArrowUpRight size={16} /></Link>
      </div>
      <div className="project-grid">
        {projects.slice(0, 3).map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  );
}
