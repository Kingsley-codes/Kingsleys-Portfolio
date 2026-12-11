import { ArrowUpRight } from "lucide-react";

const links = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/kingsley-agbam" },
  { name: "GitHub", href: "https://github.com/Kingsley-codes" },
  { name: "X", href: "https://x.com/kingsley_agbam" },
];

export default function SocialLinks() {
  return (
    <section className="contact-details">
      <h2>Find me online</h2>
      <ul className="contact-socials">
        {links.map(({ name, href }) => <li key={href}><a href={href}>{name} <ArrowUpRight size={16} /></a></li>)}
      </ul>
    </section>
  );
}
