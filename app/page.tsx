import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import ScrollToTop from "./components/ScrollToTop";

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <ScrollToTop />
      
      {/* Footer */}
      <footer style={{ 
        padding: "32px 24px", 
        background: "var(--bg-primary)", 
        borderTop: "1px solid var(--border-subtle)",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <a
            href="#home"
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "1.1rem",
              fontWeight: 700,
              color: "var(--neon-green)",
              textDecoration: "none",
            }}
          >
            <span style={{ color: "var(--text-muted)" }}>{"<"}</span>
            AM
            <span style={{ color: "var(--text-muted)" }}>{"/ >"}</span>
          </a>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", fontFamily: "var(--font-geist-mono), monospace" }}>
            Designed & Built by Akhmad Muztahid
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
