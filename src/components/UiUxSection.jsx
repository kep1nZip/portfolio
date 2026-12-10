import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const uiuxProjects = [
  {
    title: "PreDrip: The Future of Flood Mitigation",
    description:
      "An AI-assisted flood mitigation concept powered by Deep Learning (LSTM) predictions, featuring an interactive map, smart notifications, and hyper-local risk insights.",
    image: "/projects/predrip.png",
    tags: ["UI/UX Design", "Figma", "Prototyping", "LSTM Concept"],
    figmaUrl: "https://bit.ly/4rKFhir",
  },
  {
    title: "Telcom: Telkom University Community",
    description:
      "A centralized campus community platform designed to help Telkom University students discover student organizations, stay updated on events, and find cross-major project partners.",
    image: "/projects/telcom.png",
    tags: ["UI/UX Design", "Figma", "Design System", "User Flow"],
    figmaUrl:
      "https://www.figma.com/proto/dcuqThGoLR7Z6HXLJk8BGB/TelCom--Telkom-Community?node-id=346-692&p=f&t=UQglom1xfJec8fEo-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=233%3A157&show-proto-sidebar=1",
  },
  {
    title: "MyMagang",
    description:
      "A mobile application design streamlining the internship search and application workflow—from onboarding and CV management to status tracking and recruiter chat.",
    image: "/projects/mymagang.png",
    tags: ["Mobile UI/UX", "Prototyping", "User Experience"],
    figmaUrl: "https://canva.link/dx439eo1uw2j9vp",
  },
];

export const UiUxSection = () => (
  <section id="uiux" className="border-t border-foreground/10 py-24 px-4 md:py-32">
    <div className="container">
      <div className="mb-14">
        <p className="section-label">05 / UI/UX Design</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-5xl">
          Interfaces crafted for <span className="serif font-semibold text-primary">clarity.</span>
        </h2>
      </div>

      <div className="divide-y divide-foreground/10 border-y border-foreground/10">
        {uiuxProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-7 py-10 md:grid-cols-[72px_0.9fr_1.1fr] md:items-center"
          >
            <div className="text-sm font-semibold text-primary">0{index + 1}</div>
            <div className="overflow-hidden border border-foreground/10 bg-card">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold md:text-3xl">{project.title}</h3>
              <p className="mt-4 max-w-xl leading-7 text-foreground/60">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="border border-foreground/15 px-3 py-1 text-xs text-foreground/60">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-5">
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  View Prototype <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);