"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent, type RefObject } from "react";
import type { Project } from "@/data/projects";

function ProjectScene({ project, track }: { project: Project; track: RefObject<HTMLDivElement | null> }) {
  const scene = useRef<HTMLElement>(null);
  const { scrollXProgress } = useScroll({ container: track, target: scene, axis: "x", offset: ["start end", "end start"] });
  const x = useTransform(scrollXProgress, [0, 0.5, 1], ["15%", "0%", "-15%"]);
  const rotate = useTransform(scrollXProgress, [0, 0.5, 1], [9, 0, -9]);
  const scale = useTransform(scrollXProgress, [0, 0.5, 1], [0.88, 1, 0.88]);

  return (
    <article className="showcase-scene" ref={scene}>
      <div className="showcase-copy">
        <ul className="tech-tags">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <h3>{project.title}</h3>
        <p>{project.subtitle}</p>
        <Link className="text-link" href={`/projects/${project.name}`} aria-label={`Read ${project.title} case study`}>Read case study <ArrowUpRight size={16} /></Link>
      </div>
      <div className="showcase-media">
        <motion.div className="showcase-frame" style={{ x, rotate, scale }}>
          <Image src={project.heroImage} alt={`Screenshot of ${project.title}`} fill sizes="(max-width: 735px) 100vw, 760px" draggable={false} />
        </motion.div>
      </div>
    </article>
  );
}

type Drag = { pointer: number; startX: number; startScroll: number; startIndex: number; moved: boolean };

export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [active, setActive] = useState(0);
  const { scrollXProgress } = useScroll({ container: track, axis: "x" });

  function selectProject(index: number) {
    const element = track.current;
    if (!element) return;
    const selected = Math.max(0, Math.min(projects.length - 1, index));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: selected * element.clientWidth, behavior: reduced ? "instant" : "smooth" });
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    const target = event.target;
    if (event.pointerType !== "mouse" || event.button !== 0 || !(target instanceof Element) || !target.closest(".showcase-media")) return;
    const element = event.currentTarget;
    drag.current = {
      pointer: event.pointerId,
      startX: event.clientX,
      startScroll: element.scrollLeft,
      startIndex: Math.round(element.scrollLeft / element.clientWidth),
      moved: false,
    };
    element.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (current?.pointer !== event.pointerId) return;
    const distance = current.startX - event.clientX;
    if (!current.moved && Math.abs(distance) < 6) return;
    current.moved = true;
    const element = event.currentTarget;
    element.dataset.dragging = "true";
    element.scrollLeft = current.startScroll + distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (current?.pointer !== event.pointerId) return;
    drag.current = null;
    const element = event.currentTarget;
    const distance = current.startX - event.clientX;
    const nearest = Math.round(element.scrollLeft / element.clientWidth);
    delete element.dataset.dragging;
    if (current.moved) selectProject(Math.abs(distance) >= 55 && nearest === current.startIndex ? nearest + Math.sign(distance) : nearest);
  }

  return (
    <div className="showcase-stage">
      <div className="showcase-controls">
        <p id="showcase-help"><MoveHorizontal size={17} /> Swipe or drag to explore</p>
        <div className="showcase-projects" role="group" aria-label="Jump to a featured project">
          {projects.map(({ name, title }, index) => (
            <button key={name} type="button" aria-pressed={active === index} onClick={() => selectProject(index)}>{title}</button>
          ))}
        </div>
        <div className="showcase-arrows">
          <button type="button" aria-label="Previous project" aria-disabled={active === 0} onClick={() => selectProject(active - 1)}><ArrowLeft size={17} /></button>
          <button type="button" aria-label="Next project" aria-disabled={active === projects.length - 1} onClick={() => selectProject(active + 1)}><ArrowRight size={17} /></button>
        </div>
      </div>
      <div
        className="showcase-scenes"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Featured projects"
        aria-describedby="showcase-help"
        onScroll={(event) => {
          const element = event.currentTarget;
          setActive(Math.max(0, Math.min(projects.length - 1, Math.round(element.scrollLeft / element.clientWidth))));
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const destinations: Record<string, number> = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: projects.length - 1 };
          if (event.key in destinations) {
            event.preventDefault();
            selectProject(destinations[event.key]);
          }
        }}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        {projects.map((project) => <ProjectScene key={project.name} project={project} track={track} />)}
      </div>
      <div className="showcase-progress" aria-hidden="true"><motion.div style={{ scaleX: scrollXProgress }} /></div>
    </div>
  );
}
