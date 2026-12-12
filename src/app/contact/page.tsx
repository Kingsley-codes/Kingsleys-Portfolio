import type { Metadata } from "next";
import ContactForm from "@/components/contactPage/ContactForm";
import ContactInfo from "@/components/contactPage/ContactInfo";
import SocialLinks from "@/components/contactPage/SocialLinks";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main id="main-content" className="site-shell inner-page">
      <header className="page-heading">
        <p className="eyebrow"><span /> Contact</p>
        <h1>Let&apos;s build something.</h1>
        <p>Tell me about your project, the role you&apos;re hiring for, or what you&apos;d like to work on together.</p>
      </header>
      <div className="contact-grid">
        <ScrollReveal effect="bounce" enter><ContactForm /></ScrollReveal>
        <aside className="contact-aside" aria-label="Contact details and social links">
          <ScrollReveal effect="roll" direction="right" enter><ContactInfo /></ScrollReveal>
          <ScrollReveal effect="tilt" order={1}><SocialLinks /></ScrollReveal>
        </aside>
      </div>
    </main>
  );
}
