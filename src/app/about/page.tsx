import type { Metadata } from "next";
import BioSection from "@/components/aboutPage/BioSection";
import Timeline from "@/components/aboutPage/Timeline";
import SkillsGrid from "@/components/aboutPage/SkillsGrid";
import AboutProfile from "@/components/aboutPage/AboutProfile";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main id="main-content" className="site-shell inner-page">
      <AboutProfile />
      <div className="section-space"><ScrollReveal effect="tilt"><BioSection /></ScrollReveal></div>
      <Timeline />
      <div className="section-space"><SkillsGrid /></div>
    </main>
  );
}
