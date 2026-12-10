import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";

export const CertificatesSection = () => {
  return (
    <section id="certificates" className="py-24 px-4">
      <div className="container">
        <p className="section-label mb-4">
          Certificates
        </p>

        <h2 className="serif text-4xl font-semibold mb-4">
          Learning & Certifications
        </h2>

        <p className="max-w-2xl text-foreground/70 mb-10">
          Certifications and learning achievements that reflect my
          continuous growth in web development, UI/UX design, and
          modern technologies.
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
      </div>
    </section>
  );
};