import ScrollReveal from "@/components/ScrollReveal";

interface Milestone {
  year: string;
  title: string;
  company: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    year: "June 2025 - Present",
    title: "Backend Engineer",
    company: "Enforca",
    description:
      "Building and maintaining backend services for five products — Meride-Haven (ride-matching), Idonatio (donation management), AltBucks (micro-task platform), Taskgynie (home services), and Enforca Sandbox (Edu-tech). Core work includes booking logic, payment flows, webhook handling, and background task processing.",
  },
  {
    year: "Sept 2025 - Jan 2026",
    title: "Backend Engineer",
    company: "Emerj",
    description:
      "Contributed to an enterprise AI-powered regulatory intelligence platform (Legal Watch Dog) using Node.js and Express. Built web scraping pipelines, LLM integrations for summarizing regulatory changes, and standardized OpenAPI (Swagger) documentation across backend modules.",
  },
  {
    year: "Oct 2024 - June 2025",
    title: "Full-Stack Software Engineer",
    company: "Skilled Crow (Dev Studio)",
    description:
      "Designed and built full-stack web applications for clients including Declutah, a thrift listing marketplace. Developed frontend interfaces with Tailwind CSS and backend services with Node.js and Express, collaborating closely with designers and product stakeholders.",
  },
  {
    year: "June 2023 - Sept 2024",
    title: "Backend Engineer",
    company: "Proattire Technology",
    description:
      "Built and maintained backend services connecting customers, dressmakers, and vendors for bespoke clothing. Implemented authentication, role-based permissions, vendor onboarding, order and payment flows, webhook processing, and database query optimizations.",
  },
  {
    year: "Sept 2022 - Nov 2023",
    title: "Fullstack Developer",
    company: "CrownFM",
    description:
      "Maintained and improved CrownFM's digital platforms. Implemented authentication flows, role-based access control, backend data workflows, system integrations, and provided technical support for day-to-day operations.",
  },
  {
    year: "Jan 2022 - July 2022",
    title: "Computer Science Instructor",
    company: "ADEM Group of Schools",
    description:
      "Taught foundational computing concepts and practical digital skills. Led students through live projects, delivered hands-on lessons with real-life examples, and collaborated with school staff to align lesson plans with academic goals.",
  },
];

export default function Timeline() {
  return (
    <section className="timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title">Career milestones.</h2>
      <ol>
        {milestones.map(({ year, title, company, description }, index) => (
          <ScrollReveal as="li" key={company} className="timeline-entry" effect={index % 2 === 0 ? "bounce" : "roll"} direction={index % 2 === 0 ? "up" : "right"}>
            <p className="timeline-time">{year}</p>
            <div>
              <h3>{title} · {company}</h3>
              <p>{description}</p>
            </div>
          </ScrollReveal>
        ))}
      </ol>
    </section>
  );
}
