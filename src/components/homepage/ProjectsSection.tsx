import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectShowcase from "./ProjectShowcase";

export default function ProjectsSection() {
  return (
    <section className="site-shell section-space" id="projects">
      <ScrollReveal direction="left">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Case studies</p>
            <h2>Selected work.</h2>
          </div>
          <Link href="/projects" className="text-link">All projects <ArrowUpRight size={16} /></Link>
        </div>
      </ScrollReveal>
      <ProjectShowcase projects={projects.slice(0, 3)} />
    </section>
  );
}
