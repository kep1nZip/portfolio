import { Navbar } from "../components/Navbar";
import { Background } from "../components/Background";
import { FirstSection } from "../components/FirstSection";
import { AboutSection } from "../components/AboutSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { UiUxSection } from "../components/UiUxSection";
import { OtherProject } from "../components/OtherProject";
import { ContactSection } from "../components/ContactSection";
import { CertificatesSection } from "../components/CertificatesSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden relative">
      {/* Background Effects */}
      <Background />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <FirstSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <UiUxSection />
        <OtherProject />
        <CertificatesSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};