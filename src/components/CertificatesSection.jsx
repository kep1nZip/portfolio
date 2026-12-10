import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";

const testScores = [
  {
    name: "EPrT (English Proficiency Test)",
    issuer: "Language Center (LaC) · Telkom University",
    score: "523",
    date: "Oct 2024",
    description:
      "Standardized academic English proficiency assessment covering listening comprehension, reading comprehension, and written structure.",
  },
  {
    name: "ECCT (English Communicative Competence Test)",
    issuer: "Language Center (LaC) · Telkom University",
    score: "3.25",
    date: "Feb 2025",
    description:
      "Spoken English communicative assessment evaluating pronunciation, grammar, vocabulary, flow of speech, idea construction, and task completion.",
  },
];

export const CertificatesSection = () => {
  return (
    <section id="certificates" className="border-t border-foreground/10 py-24 px-4 md:py-32">
      <div className="container">
        <p className="section-label mb-4">
          07 / Credentials
        </p>

        <h2 className="serif text-4xl font-semibold mb-4">
          Learning &amp; Certifications
        </h2>

        <p className="max-w-2xl text-foreground/70 mb-10">
          Certifications, competition honors, and language credentials that reflect my
          continuous growth in software engineering, networking, and communication.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => {
            const hasLink = Boolean(certificate.driveUrl && certificate.driveUrl !== "#");
            const CardWrapper = hasLink ? "a" : "article";
            const linkProps = hasLink
              ? {
                  href: certificate.driveUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <CardWrapper
                key={certificate.title}
                {...linkProps}
                className="group block overflow-hidden border border-border bg-card card-hover"
              >
                <div className="overflow-hidden">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {certificate.title}
                    </h3>
                    {hasLink && (
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-primary mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    )}
                  </div>

                  <p className="text-sm text-foreground/70 mt-1">
                    {certificate.issuer}
                  </p>

                  <p className="text-xs uppercase tracking-wider text-primary mt-3">
                    {certificate.year}
                  </p>
                </div>
              </CardWrapper>
            );
          })}
        </div>

        <div className="mt-14 pt-12 border-t border-foreground/10">
          <p className="section-label mb-6">Language Proficiency</p>
          <div className="grid gap-6 md:grid-cols-2">
            {testScores.map((test) => (
              <article
                key={test.name}
                className="border border-border bg-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg">{test.name}</h3>
                      <p className="text-sm text-foreground/70 mt-1">{test.issuer}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-2xl font-bold text-primary">{test.score}</span>
                      <p className="text-xs uppercase tracking-wider text-foreground/50 mt-0.5">
                        {test.date}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-foreground/65">
                    {test.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};