import Link from "next/link";
import { ArrowDown, ArrowUpRight, Database, Layers3, MapPin, Server, Workflow } from "lucide-react";
import RequestTrace from "@/components/homepage/RequestTrace";
import HeroMotion from "@/components/homepage/HeroMotion";

const stack = [
  { name: "Next.js", icon: Layers3 },
  { name: "TypeScript", icon: Workflow },
  { name: "Node.js", icon: Server },
  { name: "MongoDB", icon: Database },
];

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="site-shell">
        <HeroMotion copy={
          <div className="hero-copy">
            <p className="eyebrow"><span /> Full-stack engineer</p>
            <h1><span className="hero-title-mask"><span>Building the web</span></span>{" "}<span className="hero-title-mask hero-accent"><span>end to end.</span></span></h1>
            <p className="hero-intro">I&apos;m Kingsley Agbam. I build web applications from the interface you use to the APIs and databases behind it.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#projects">Explore my work <ArrowDown size={17} /></Link>
              <a className="button button-outline" href="/Agbam_Kingsley_Resume.pdf">View résumé <ArrowUpRight size={17} /></a>
            </div>
            <p className="hero-location"><MapPin size={15} /> Based in Lagos, Nigeria</p>
          </div>
        } graph={<RequestTrace />} />
        <div className="hero-stack">
          <p className="eyebrow">Core stack</p>
          <ul>{stack.map(({ name, icon: Icon }) => <li key={name}><Icon size={19} aria-hidden="true" />{name}</li>)}</ul>
          <Link href="/about#skills" className="text-link">Skills map <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
