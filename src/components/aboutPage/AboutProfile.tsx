import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function AboutProfile() {
  return (
    <header className="about-profile">
      <div className="page-heading">
        <p className="eyebrow"><span /> About me</p>
        <h1>Agbam Kingsley Emeka.</h1>
        <p>Full-stack engineer with a focus on backend systems, from payments and webhooks to the APIs behind web products.</p>
        <div className="hero-actions">
          <a className="button button-outline" href="/Agbam_Kingsley_Resume.pdf">View résumé <ArrowUpRight size={17} /></a>
          <span className="hero-location"><MapPin size={16} /> Lagos, Nigeria</span>
        </div>
      </div>
      <ScrollReveal effect="roll" direction="right" enter>
        <div className="profile-photo">
          <Image src="https://res.cloudinary.com/dbeyl29fl/image/upload/v1769604748/k5yzbaza1zee88mgquab.jpg" alt="Agbam Kingsley Emeka" fill sizes="(max-width: 640px) 100vw, 340px" priority />
        </div>
      </ScrollReveal>
    </header>
  );
}
