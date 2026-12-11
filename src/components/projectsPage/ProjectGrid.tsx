"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = projects.filter(({ title, subtitle, techStack }) =>
    [title, subtitle, ...techStack].join(" ").toLowerCase().includes(search),
  );

  return (
    <>
      <div className="project-toolbar">
        <label className="project-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" placeholder="Search projects or technologies" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search projects or technologies" />
        </label>
        <p role="status">{matches.length} {matches.length === 1 ? "project" : "projects"}</p>
      </div>
      {matches.length > 0 ? (
        <div className="project-grid">{matches.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
      ) : <p className="empty-state">No matching projects. Try a different search.</p>}
    </>
  );
}
