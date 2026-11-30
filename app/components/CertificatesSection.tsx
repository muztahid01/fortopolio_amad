"use client";

import { useEffect, useRef, useState } from "react";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "kompetensi" | "pelatihan" | "lainnya";
  categoryLabel: string;
  description: string;
  skills: string[];
  /** Letakkan file gambar (.png/.jpg/.webp) atau .pdf di folder public/certificates/, lalu isi path-nya di sini, misal: "/certificates/bnsp-jwd.pdf" */
  fileUrl?: string;
}

const certificates: CertificateItem[] = [
  {
    id: "bnsp-junior-web-dev",
    title: "Sertifikasi BNSP Junior Web Development",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "2025",
    category: "kompetensi",
    categoryLabel: "Sertifikasi Kompetensi",
    description:
      "Sertifikasi kompetensi profesi nasional di bidang pengembangan aplikasi web, mencakup perancangan antarmuka, implementasi kode terstruktur, dan pengelolaan basis data.",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Web Development"],
    fileUrl: "/images/bnsp.jpg",
  },
  {
    id: "myskill-wordpress-batch-10",
    title: "Website Development With WordPress (Batch 10)",
    issuer: "MySkill Intensive Bootcamp",
    year: "2026",
    category: "pelatihan",
    categoryLabel: "Pelatihan & Bootcamp",
    description:
      "Menyelesaikan program MySkill Intensive Bootcamp: Website Development With WordPress (20 November 2025 – 22 Januari 2026).",
    skills: ["WordPress", "Website Development", "CMS", "Web Design"],
    fileUrl: "/images/Akhmad%20Muztahid%20-%20Sertif%20Rapor%20Webdev.jpg",
  },
  // Tambahkan sertifikat lainnya di bawah ini sesuai format di atas:
  // {
  //   id: "contoh-sertifikat-2",
  //   title: "Nama Sertifikat",
  //   issuer: "Nama Lembaga / Penyelenggara",
  //   year: "2025",
  //   category: "pelatihan",
  //   categoryLabel: "Pelatihan / Bootcamp",
  //   description: "Deskripsi singkat mengenai kompetensi atau materi yang dipelajari.",
  //   skills: ["React.js", "Next.js"],
  //   fileUrl: "/certificates/nama-file.png",
  // },
];

export default function CertificatesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | "kompetensi" | "pelatihan" | "lainnya">("all");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredCerts = certificates.filter((cert) =>
    activeFilter === "all" ? true : cert.category === activeFilter
  );

  const getPreviewUrl = (url: string) => {
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
      return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    }
    return url;
  };

  const isIframePreview = (url?: string) =>
    Boolean(
      url &&
        (url.toLowerCase().endsWith(".pdf") ||
          url.includes("drive.google.com/file/d/"))
    );

  return (
    <section
      id="certificates"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "50px", textAlign: "center" }}>
          <p className="section-label">{"< Credentials & Achievements />"}</p>
          <h2 className="section-title">
            Certificates &amp; <span style={{ color: "var(--neon-cyan)" }}>Licenses</span>
          </h2>
          <div
            style={{
              width: "60px",
              height: "4px",
              background: "var(--neon-cyan)",
              margin: "24px auto",
              borderRadius: "2px",
            }}
          />
          <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto", fontSize: "1rem" }}>
            Sertifikasi kompetensi, pelatihan, dan pencapaian resmi yang telah saya raih.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "48px",
          }}
        >
          {[
            { key: "all", label: "Semua" },
            { key: "kompetensi", label: "Sertifikasi Kompetensi" },
            { key: "pelatihan", label: "Pelatihan & Bootcamp" },
            { key: "lainnya", label: "Lainnya" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveFilter(tab.key as typeof activeFilter)}
              style={{
                padding: "8px 20px",
                borderRadius: "30px",
                border:
                  activeFilter === tab.key
                    ? "1px solid var(--neon-cyan)"
                    : "1px solid var(--border-subtle)",
                background:
                  activeFilter === tab.key
                    ? "rgba(0, 212, 255, 0.12)"
                    : "rgba(10, 15, 30, 0.6)",
                color:
                  activeFilter === tab.key
                    ? "var(--neon-cyan)"
                    : "var(--text-secondary)",
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        {filteredCerts.length === 0 ? (
          <div
            className="card-cyber"
            style={{
              padding: "40px 24px",
              textAlign: "center",
              color: "var(--text-muted)",
              fontFamily: "var(--font-geist-mono), monospace",
            }}
          >
            Belum ada sertifikat pada kategori ini.
          </div>
        ) : (
          <div
            className="certs-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "28px",
            }}
          >
            {filteredCerts.map((cert, index) => (
              <div
                key={cert.id}
                className="card-cyber"
                style={{
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "20px",
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s ease ${index * 0.12}s`,
                  borderTop: "3px solid var(--neon-cyan)",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "14px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span className="tag-cyan">{cert.categoryLabel}</span>
                    <span
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.8rem",
                        color: "var(--neon-green)",
                        padding: "3px 10px",
                        borderRadius: "100px",
                        background: "rgba(0, 255, 159, 0.08)",
                        border: "1px solid rgba(0, 255, 159, 0.25)",
                      }}
                    >
                      {cert.year}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "6px",
                      lineHeight: 1.35,
                    }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--neon-cyan)",
                      fontSize: "0.9rem",
                      fontFamily: "var(--font-geist-mono), monospace",
                      marginBottom: "14px",
                    }}
                  >
                    {cert.issuer}
                  </p>
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.93rem",
                      lineHeight: 1.7,
                      marginBottom: "18px",
                    }}
                  >
                    {cert.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {cert.skills.map((skill) => (
                      <span key={skill} className="tag-cyber">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ paddingTop: "12px", borderTop: "1px solid var(--border-subtle)" }}>
                  {cert.fileUrl ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="btn-secondary"
                      style={{
                        width: "100%",
                        justifyContent: "center",
                        borderColor: "rgba(0, 212, 255, 0.4)",
                        color: "var(--neon-cyan)",
                      }}
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span>Lihat Sertifikat</span>
                    </button>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        padding: "10px 16px",
                        borderRadius: "4px",
                        border: "1px dashed var(--border-subtle)",
                        color: "var(--text-muted)",
                        fontSize: "0.8rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                      }}
                    >
                      <span>File sertifikat segera ditambahkan</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      {selectedCert && selectedCert.fileUrl && (
        <div
          onClick={() => setSelectedCert(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "rgba(3, 7, 18, 0.88)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "860px",
              maxHeight: "90vh",
              background: "var(--bg-card)",
              border: "1px solid rgba(0, 212, 255, 0.4)",
              borderRadius: "12px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid var(--border-subtle)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div>
                <h4 style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "1.05rem" }}>
                  {selectedCert.title}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "var(--neon-cyan)", fontFamily: "monospace" }}>
                  {selectedCert.issuer} • {selectedCert.year}
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ padding: "6px 14px", fontSize: "0.75rem" }}
                >
                  Buka Tab Baru
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Tutup preview sertifikat"
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "6px",
                    color: "var(--text-secondary)",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            <div style={{ flex: 1, overflow: "auto", padding: "16px", background: "#050914" }}>
              {isIframePreview(selectedCert.fileUrl) ? (
                <iframe
                  src={getPreviewUrl(selectedCert.fileUrl)}
                  title={selectedCert.title}
                  allow="autoplay"
                  style={{ width: "100%", height: "70vh", border: "none", borderRadius: "6px" }}
                />
              ) : (
                <img
                  src={selectedCert.fileUrl}
                  alt={selectedCert.title}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "72vh",
                    objectFit: "contain",
                    borderRadius: "6px",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          #certificates {
            padding: 60px 16px !important;
          }
          .certs-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
