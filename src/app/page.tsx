import HeroSection from "@/components/homepage/HeroSection";
import ProjectsSection from "@/components/homepage/ProjectsSection";
import SkillsGrid from "@/components/aboutPage/SkillsGrid";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <ProjectsSection />
      <div className="site-shell section-space"><SkillsGrid /></div>
      <div className="site-shell section-space">
        <ScrollReveal direction="up">
          <section className="home-contact">
            <div>
              <p className="eyebrow"><span /> Contact</p>
              <h2>Let&apos;s build something.</h2>
            </div>
            <Link className="button button-primary" href="/contact">Get in touch <ArrowUpRight size={18} /></Link>
          </section>
        </ScrollReveal>
      </div>
    </main>
  );
}
