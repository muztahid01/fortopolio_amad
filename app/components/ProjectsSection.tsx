"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ProjectItem {
  id: string;
  title: string;
  category: "all" | "web" | "spk" | "mobile";
  categoryLabel: string;
  description: string;
  fullDetails: string;
  features: string[];
  tech: string[];
  link: string;
  github: string;
  image: string;
}

const projects: ProjectItem[] = [
  {
    id: "sim-project",
    title: "Sistem Informasi Manajemen",
    category: "web",
    categoryLabel: "Web Application",
    description:
      "Aplikasi sistem informasi berbasis web yang dikembangkan menggunakan framework Laravel untuk manajemen data dan operasional.",
    fullDetails:
      "Sistem Informasi Manajemen dirancang untuk menyederhanakan proses pendataan, inventarisasi, dan pelaporan berkala. Dilengkapi dengan otorisasi multi-role (Admin, Operator, User), dashboard ringkasan statistik, validasi form terpusat, dan ekspor laporan terstruktur.",
    features: [
      "Role-Based Access Control (RBAC) aman",
      "Dashboard statistik operasional real-time",
      "Manajemen CRUD data terintegrasi",
      "Ekspor laporan (PDF/Excel) otomatis",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Blade"],
    link: "https://github.com/muztahid01/Sistem-pelayanan-administrasi",
    github: "https://github.com/muztahid01/Sistem-pelayanan-administrasi",
    image: "/images/Screenshot 2026-02-13 193142.png",
  },
  {
    id: "spk-project",
    title: "Sistem Pendukung Keputusan",
    category: "spk",
    categoryLabel: "Decision Support System",
    description:
      "Sistem pendukung keputusan berbasis web yang dikembangkan menggunakan framework Laravel untuk analisis perankingan data operasional.",
    fullDetails:
      "Platform pengambilan keputusan berbasis kriteria bobot analitis. Menggunakan algoritma kalkulasi terstruktur untuk mengeliminasi bias subjektif dalam penentuan prioritas dan rekomendasi terbaik bagi manajerial.",
    features: [
      "Kustomisasi kriteria dan pembobotan dinamis",
      "Kalkulasi matriks keputusan presisi",
      "Visualisasi grafik peringkat hasil akhir",
      "Pencetakan hasil rekomendasi keputusan",
    ],
    tech: ["Laravel", "PHP", "Bootstrap", "JavaScript", "MySQL"],
    link: "https://github.com/muztahid01/sistem_evaluasi_kinerja",
    github: "https://github.com/muztahid01/sistem_evaluasi_kinerja",
    image: "/images/Screenshot 2026-08-11 132748.png",
  },
];

export default function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"all" | "web" | "spk">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "all") return true;
    return project.category === activeCategory;
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ marginBottom: "40px" }}>
          <p className="section-label">{"< Selected Work />"}</p>
          <h2 className="section-title">
            Featured <span style={{ color: "var(--neon-cyan)" }}>Projects</span>
          </h2>
          <div
            style={{
              width: "60px",
              height: "4px",
              background: "var(--neon-cyan)",
              margin: "24px 0",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "40px",
          }}
        >
          {[
            { key: "all", label: "All Projects" },
            { key: "web", label: "Web Applications" },
            { key: "spk", label: "Decision Systems (SPK)" },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key as any)}
              style={{
                padding: "8px 18px",
                borderRadius: "20px",
                border:
                  activeCategory === cat.key
                    ? "1px solid var(--neon-cyan)"
                    : "1px solid var(--border-subtle)",
                background:
                  activeCategory === cat.key
                    ? "rgba(0, 212, 255, 0.12)"
                    : "rgba(10, 15, 30, 0.6)",
                color:
                  activeCategory === cat.key
                    ? "var(--neon-cyan)"
                    : "var(--text-secondary)",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
          }}
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="card-cyber"
              style={{
                padding: "24px",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${index * 0.2}s`,
                display: "flex",
                flexDirection: "column",
                height: "100%",
                cursor: "pointer",
              }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Thumbnail */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "210px",
                  marginBottom: "20px",
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  style={{
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                  }}
                  className="project-thumb"
                />
                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    background: "rgba(3, 7, 18, 0.85)",
                    border: "1px solid rgba(0, 212, 255, 0.3)",
                    color: "var(--neon-cyan)",
                    fontSize: "0.75rem",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    fontFamily: "var(--font-geist-mono), monospace",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  {project.categoryLabel}
                </span>
              </div>

              {/* Title & Quick Links */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "12px",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  {project.title}
                </h3>
                <div
                  style={{ display: "flex", gap: "10px", marginTop: "4px" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    style={{ width: "24px", height: "24px" }}
                    title="Source Code"
                  >
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    style={{ width: "24px", height: "24px" }}
                    title="Live Demo"
                  >
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <p
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  flexGrow: 1,
                  marginBottom: "20px",
                  fontSize: "0.95rem",
                }}
              >
                {project.description}
              </p>

              {/* Tech Stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
                {project.tech.map((t) => (
                  <span key={t} className="tag-cyan" style={{ fontSize: "0.75rem" }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* View Details Prompt */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.85rem",
                  color: "var(--neon-green)",
                  fontFamily: "var(--font-geist-mono), monospace",
                  marginTop: "auto",
                }}
              >
                <span>Click for full preview</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(3, 7, 18, 0.85)",
            backdropFilter: "blur(12px)",
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid rgba(0, 255, 159, 0.3)",
              borderRadius: "16px",
              maxWidth: "800px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 0 50px rgba(0, 255, 159, 0.15)",
              position: "relative",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                zIndex: 10,
                background: "rgba(3, 7, 18, 0.8)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                color: "var(--text-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              ✕
            </button>

            {/* Modal Image */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "320px",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Modal Content */}
            <div style={{ padding: "32px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
                <div>
                  <span className="tag-cyan" style={{ fontSize: "0.8rem", marginBottom: "8px", display: "inline-block" }}>
                    {selectedProject.categoryLabel}
                  </span>
                  <h3 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {selectedProject.title}
                  </h3>
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "8px 16px", fontSize: "0.85rem" }}
                  >
                    GitHub Repo
                  </a>
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: "8px 16px", fontSize: "0.85rem" }}
                  >
                    <span>Visit Live</span>
                  </a>
                </div>
              </div>

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1rem", marginBottom: "24px" }}>
                {selectedProject.fullDetails}
              </p>

              <h4 style={{ color: "var(--neon-green)", fontFamily: "var(--font-geist-mono), monospace", fontSize: "1rem", marginBottom: "12px" }}>
                Key Features & Highlights:
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px 0", display: "flex", flexDirection: "column", gap: "8px" }}>
                {selectedProject.features.map((feat, idx) => (
                  <li key={idx} style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                    <span style={{ color: "var(--neon-green)" }}>▹</span>
                    {feat}
                  </li>
                ))}
              </ul>

              <h4 style={{ color: "var(--neon-cyan)", fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.95rem", marginBottom: "12px" }}>
                Technologies Used:
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {selectedProject.tech.map((t) => (
                  <span key={t} className="tag-cyan" style={{ padding: "4px 12px" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .card-cyber:hover .project-thumb {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          #projects {
            padding: 60px 16px !important;
          }
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
          .card-cyber {
            padding: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
