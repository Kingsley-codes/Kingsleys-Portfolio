import { Database, Monitor, Server, UsersRound } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const layers = [
  { title: "Interface", icon: Monitor, tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"], description: "Accessible interfaces and responsive layouts." },
  { title: "Application", icon: Server, tools: ["Node.js", "Express.js"], description: "APIs, payment flows, and background jobs." },
  { title: "Data & infrastructure", icon: Database, tools: ["MongoDB", "Docker", "AWS S3"], description: "Data models, containerized services, and object storage." },
];

export default function SkillsGrid() {
  return (
    <section id="skills" className="skills-section">
      <ScrollReveal direction="left">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Skills</p>
            <h2>How my stack fits together.</h2>
          </div>
        </div>
      </ScrollReveal>
      <ol className="skill-graph skill-graph-animated">
        {layers.map(({ title, icon: Icon, tools, description }, index) => (
          <ScrollReveal as="li" key={title} className="skill-node" order={index}>
            <span className="trace-node-icon"><Icon size={22} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="tech-tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </ScrollReveal>
        ))}
      </ol>
      <p className="skills-team"><UsersRound size={18} /> I also lead teams, mentor developers, and review code.</p>
    </section>
  );
}
