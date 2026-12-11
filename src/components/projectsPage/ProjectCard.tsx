import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.name}`} className="project-card-link">
        <div className="project-preview">
          <Image src={project.heroImage} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px" />
        </div>
        <div className="project-card-body">
          <ul className="tech-tags">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          <h3>{project.title} <span className="project-arrow"><ArrowUpRight size={19} /></span></h3>
          <p>{project.subtitle}</p>
        </div>
      </Link>
    </article>
  );
}
