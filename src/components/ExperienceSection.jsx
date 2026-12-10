import { motion } from "framer-motion";

const experiences = [
  {
    role: "Frontend Developer",
    organization: "Chevalier Laboratory SAS",
    type: "Apprenticeship",
    period: "Nov 2025 — Aug 2026",
    location: "Bandung, Indonesia · Hybrid",
    description:
      "Implementing responsive user interfaces, building interactive front-end components with JavaScript, and contributing to production web development workflows.",
    highlights: ["JavaScript", "Front-End Development", "Responsive UI"],
  },
  {
    role: "Kominfo / Public Documentation Staff",
    organization: "Federation of Informatics Athletes (FIA) · Telkom University",
    type: "Organization",
    period: "Apr 2025 — Apr 2026",
    location: "Bandung, Indonesia",
    description:
      "Managed digital publications, event documentation, and visual communication media for student informatics sports and community programs.",
    highlights: ["Digital Media", "Event Documentation", "Visual Communication"],
  },
];

export const ExperienceSection = () => (
  <section id="experience" className="border-t border-foreground/10 py-24 px-4 md:py-32">
    <div className="container">
      <div className="mb-14">
        <p className="section-label">02 / Experience</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-5xl">
          Roles &amp; <span className="serif font-semibold text-primary">involvement.</span>
        </h2>
      </div>

      <div className="divide-y divide-foreground/10 border-y border-foreground/10">
        {experiences.map((item, index) => (
          <motion.article
            key={`${item.role}-${item.organization}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            className="grid gap-6 py-9 md:grid-cols-[0.36fr_0.64fr]"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {item.period}
              </p>
              <p className="mt-2 text-sm text-foreground/60">{item.location}</p>
              <span className="mt-3 inline-block border border-foreground/15 px-3 py-1 text-xs text-foreground/70">
                {item.type}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">{item.role}</h3>
              <p className="mt-1 font-medium text-foreground/80">{item.organization}</p>
              <p className="mt-4 max-w-2xl leading-7 text-foreground/65">
                {item.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="border border-foreground/15 px-3 py-1 text-xs text-foreground/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);