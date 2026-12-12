import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Database, Monitor, Server } from "lucide-react";
import { projects } from "@/data/projects";
import ScrollReveal from "@/components/ScrollReveal";

type PageProps = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return projects.map(({ name }) => ({ name }));
}

async function getProject(params: PageProps["params"]) {
  const { name } = await params;
  const project = projects.find((item) => item.name === name);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project.title, description: project.subtitle };
}

export default async function ProjectPage({ params }: PageProps) {
  const project = await getProject(params);
  const [frontend, api, database, ...integrations] = project.techStack;
  const layers = [
    { title: "Interface", tech: frontend, icon: Monitor },
    { title: "API", tech: api, icon: Server },
    { title: "Database", tech: database, icon: Database },
  ];

  return (
    <main className="site-shell inner-page case-page" id="main-content">
      <Link href="/projects" className="text-link case-back"><ArrowLeft size={16} /> All projects</Link>
      <header className="page-heading">
        <p className="eyebrow"><span /> Case study</p>
        <h1>{project.title}.</h1>
        <p>{project.subtitle}</p>
        <div className="hero-actions">
          {project.links.live && <a className="button button-primary" href={project.links.live}>Visit live site <ArrowUpRight size={17} /></a>}
          {project.links.source && <a className="button button-outline" href={project.links.source}>Source code <ArrowUpRight size={17} /></a>}
        </div>
      </header>
      <ScrollReveal effect="tilt">
        <div className="case-image">
          <Image src={project.heroImage} alt={`Screenshot of ${project.title}`} fill sizes="(max-width: 1240px) 100vw, 1200px" priority />
        </div>
      </ScrollReveal>
      <dl className="case-meta">
        <div><dt>Role</dt><dd>{project.meta.role}</dd></div>
        <div><dt>Duration</dt><dd>{project.meta.duration}</dd></div>
        <div><dt>Team</dt><dd>{project.meta.team}</dd></div>
      </dl>
      <section className="section-space case-architecture">
        <div className="section-heading"><div><p className="eyebrow"><span /> Architecture</p><h2>How it&apos;s built.</h2></div></div>
        <ol className="skill-graph skill-graph-animated">
          {layers.map(({ title, tech, icon: Icon }, index) => (
            <ScrollReveal className="skill-node" as="li" key={title} order={index}>
              <span className="trace-node-icon"><Icon size={21} /></span>
              <h3>{title}</h3>
              <p>{tech}</p>
            </ScrollReveal>
          ))}
        </ol>
        {integrations.length > 0 && <div className="case-integrations"><h3>Integrations</h3><ul className="tech-tags">{integrations.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>}
      </section>
      <div className="case-narrative section-space">
        <section>
          <h2>The challenge</h2>
          <ul>{project.challenge.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul>
        </section>
        <section>
          <h2>The solution</h2>
          <p>{project.solution.description}</p>
          <ul>{project.solution.strategies.map((strategy) => <li key={strategy}>{strategy}</li>)}</ul>
        </section>
      </div>
      <section className="section-space">
        <div className="section-heading"><h2>Results.</h2></div>
        <ScrollReveal effect="bounce">
          <dl className="case-results">
            {project.results.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </ScrollReveal>
      </section>
    </main>
  );
}
