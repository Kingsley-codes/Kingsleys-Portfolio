"use client";

import { ArrowUpRight, GitBranch } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/data/projects";

type SceneProps = {
  project: Project;
  index: number;
  count: number;
  progress: MotionValue<number>;
  pinned: boolean;
  active: boolean;
};

function ProjectScene({ project, index, count, progress, pinned, active }: SceneProps) {
  const start = index / count;
  const end = (index + 1) / count;
  const blend = 0.19 / count;
  const stops = [start - blend, start + blend, end - blend, end + blend];
  const first = index === 0;
  const last = index === count - 1;
  const opacity = useTransform(progress, stops, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const imageX = useTransform(progress, stops, [first ? "0%" : "98%", "0%", "0%", last ? "0%" : "-88%"]);
  const imageScale = useTransform(progress, stops, [first ? 1 : 0.8, 1, 1, last ? 1 : 0.85]);
  const imageRotation = useTransform(progress, stops, [first ? 0 : 9, 0, 0, last ? 0 : -7]);
  const copyStops = [start, start + blend, end - blend, end];
  const copyY = useTransform(progress, copyStops, [first ? 0 : 22, 0, 0, last ? 0 : -18]);
  const copyOpacity = useTransform(progress, copyStops, [first ? 1 : 0.82, 1, 1, last ? 1 : 0.82]);
  const inactive = pinned && !active;

  return (
    <article className="showcase-scene" inert={inactive} aria-hidden={inactive || undefined}>
      <motion.div className="showcase-copy" style={pinned ? { y: copyY, opacity: copyOpacity } : undefined}>
        <ul className="tech-tags">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <h3>{project.title}</h3>
        <p>{project.subtitle}</p>
        <Link className="text-link" href={`/projects/${project.name}`} aria-label={`Read ${project.title} case study`}>Read case study <ArrowUpRight size={16} /></Link>
      </motion.div>
      <div className="showcase-media">
        <motion.div className="showcase-frame" style={pinned ? { x: imageX, scale: imageScale, rotate: imageRotation, opacity } : undefined}>
          <Image src={project.heroImage} alt={`Screenshot of ${project.title}`} fill sizes="(max-width: 735px) 100vw, 760px" />
        </motion.div>
      </div>
    </article>
  );
}

export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 620px) and (min-width: 365px)");
    const update = () => setPinned(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.min(projects.length - 1, Math.floor(progress * projects.length));
    setActive(index);
  });

  function selectProject(index: number) {
    if (!track.current) return;
    const start = track.current.getBoundingClientRect().top + window.scrollY;
    const travel = track.current.offsetHeight - window.innerHeight;
    const progress = (index + 0.5) / projects.length;
    window.scrollTo({ top: start + travel * progress, behavior: "smooth" });
  }

  return (
    <div className="showcase-track" data-pinned={pinned} ref={track} style={{ "--scene-count": projects.length } as CSSProperties}>
      <div className="showcase-stage">
        <div className="showcase-controls">
          <p><GitBranch size={16} /> Featured projects</p>
          <div role="group" aria-label="Jump to a featured project">
            {projects.map(({ name, title }, index) => (
              <button key={name} type="button" aria-pressed={active === index} onClick={() => selectProject(index)}>{title}</button>
            ))}
          </div>
        </div>
        <div className="showcase-scenes">
          {projects.map((project, index) => (
            <ProjectScene key={project.name} project={project} index={index} count={projects.length} progress={scrollYProgress} pinned={pinned} active={active === index} />
          ))}
        </div>
        <div className="showcase-progress" aria-hidden="true"><motion.div style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </div>
  );
}
