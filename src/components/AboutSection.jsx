import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export const AboutSection = () => (
  <section id="about" className="border-t border-foreground/10 py-24 px-4 md:py-32">
    <div className="container">
      <div className="grid gap-12 md:grid-cols-[0.35fr_0.65fr]">
        <div>
          <p className="section-label">01 / About</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            A little<br />
            <span className="serif font-semibold text-primary">about me.</span>
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl border-l border-foreground/15 pl-6 md:pl-10"
        >
          <h3 className="text-2xl font-semibold">Software Engineering, Web &amp; Data</h3>
          <div className="mt-6 space-y-5 text-foreground/65 leading-7">
            <p>
              I&apos;m an Informatics undergraduate at Telkom University with a strong
              passion for web development and data. I enjoy building user-focused
              web applications while exploring how data and analytical thinking can
              be used to solve problems and improve systems.
            </p>
            <p>
              My interests span both frontend and backend development, with hands-on
              experience using technologies such as React, JavaScript, Spring Boot,
              Go, and Python. I also enjoy working with UI/UX design and translating
              ideas into practical, well-structured digital solutions.
            </p>
            <p>
              Currently, I&apos;m continuously sharpening my skills in software
              engineering, web development, data, and system design through
              academic work, apprenticeship experience, and personal projects.
            </p>
          </div>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 font-medium text-primary hover:underline">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);