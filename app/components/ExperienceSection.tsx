"use client";

import { useEffect, useRef, useState } from "react";

interface TimelineItem {
  year: string;
  role: string;
  institution: string;
  location: string;
  description: string;
  points?: string[];
  skills: string[];
  category: "work" | "education" | "organization";
}

const experiences: TimelineItem[] = [
  {
    year: "Okt 2025 - Nov 2025",
    role: "Magang - Staf Administrasi",
    institution: "Dinas Pendidikan Kabupaten Cirebon",
    location: "Sumber, Cirebon, Indonesia",
    description: "Instansi pemerintah daerah yang menangani urusan pendidikan di Kabupaten Cirebon.",
    points: [
      "Melakukan penginputan dan pengolahan data serta membantu pengelolaan dokumen administrasi.",
      "Mendukung kegiatan administrasi dan operasional instansi.",
      "Membantu penyelesaian pekerjaan sesuai arahan dan kebutuhan instansi.",
    ],
    skills: ["Microsoft Excel", "Pengolahan Data", "Administrasi", "Problem Solving"],
    category: "work",
  },
  {
    year: "Agu 2025 - Sep 2025",
    role: "Koordinator Logistik KKM",
    institution: "Kuliah Kerja Mahasiswa (KKM) UMC",
    location: "Cirebon, Indonesia",
    description: "Mengelola kebutuhan logistik dan berkolaborasi dalam program pengabdian masyarakat Universitas Muhammadiyah Cirebon.",
    points: [
      "Mengoordinasikan kebutuhan logistik selama kegiatan pengabdian masyarakat.",
      "Berkolaborasi dengan anggota tim dan perangkat desa dalam pelaksanaan program kerja.",
      "Berpartisipasi dalam program pengembangan potensi desa, pembuatan NIB UMKM, dan kegiatan edukasi masyarakat.",
    ],
    skills: ["Teamwork", "Communication", "Problem Solving", "Koordinasi Logistik"],
    category: "organization",
  },
  {
    year: "Okt 2022 - Sep 2026",
    role: "Sarjana (S1) Teknik Informatika",
    institution: "Universitas Muhammadiyah Cirebon",
    location: "Cirebon",
    description: "Lulusan Teknik Informatika dengan fokus pada pengembangan aplikasi web, rekayasa perangkat lunak, dan basis data.",
    points: [
      "IPK: 3.51 / 4.00",
      "Mempelajari pemrograman, pengembangan aplikasi web, dan pengelolaan basis data.",
      "Memahami rekayasa perangkat lunak dan perancangan sistem informasi.",
      "Mengembangkan proyek aplikasi web menggunakan Laravel, PHP, JavaScript, dan MySQL.",
      "Mempelajari penerapan metode MOORA dalam sistem pendukung keputusan.",
    ],
    skills: ["Laravel", "PHP", "JavaScript", "MySQL", "Sistem Informasi"],
    category: "education",
  },
  {
    year: "Jul 2018 - Jun 2021",
    role: "Senior High School - Jurusan IPS",
    institution: "SMAN 1 Arjawinangun",
    location: "Arjawinangun, Cirebon",
    description: "Menyelesaikan pendidikan menengah atas di Jurusan Ilmu Pengetahuan Sosial (IPS).",
    points: ["Nilai Rata-rata: 7.50 / 10.00"],
    skills: ["Ilmu Pengetahuan Sosial", "Communication", "Teamwork"],
    category: "education",
  },
];

export default function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "work" | "education" | "organization">("all");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredItems = experiences.filter((item) => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-secondary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ marginBottom: "50px", textAlign: "center" }}>
          <p className="section-label">{"< Journey & Resume />"}</p>
          <h2 className="section-title">
            Experience, <span style={{ color: "var(--neon-green)" }}>Education</span> & Organisasi
          </h2>
          <div
            style={{
              width: "60px",
              height: "4px",
              background: "var(--neon-green)",
              margin: "24px auto",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Filter buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "50px",
          }}
        >
          {[
            { key: "all", label: "Semua Riwayat" },
            { key: "work", label: "💼 Pengalaman Proyek/Kerja" },
            { key: "education", label: "🎓 Pendidikan" },
            { key: "organization", label: "👥 Organisasi" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              style={{
                padding: "8px 20px",
                borderRadius: "30px",
                border:
                  activeTab === tab.key
                    ? "1px solid var(--neon-green)"
                    : "1px solid var(--border-subtle)",
                background:
                  activeTab === tab.key
                    ? "rgba(0,255,159,0.12)"
                    : "rgba(10,15,30,0.6)",
                color:
                  activeTab === tab.key
                    ? "var(--neon-green)"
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

        {/* Timeline container */}
        <div
          style={{
            position: "relative",
            paddingLeft: "36px",
            marginLeft: "10px",
            borderLeft: "2px dashed rgba(0, 255, 159, 0.25)",
          }}
        >
          {filteredItems.map((item, index) => (
            <div
              key={index}
              style={{
                position: "relative",
                marginBottom: "48px",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(30px)",
                transition: `all 0.6s ease ${index * 0.15}s`,
              }}
            >
              {/* Timeline Dot */}
              <div
                style={{
                  position: "absolute",
                  left: "-46px",
                  top: "4px",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background:
                    item.category === "work"
                      ? "var(--neon-green)"
                      : item.category === "education"
                      ? "var(--neon-cyan)"
                      : "var(--neon-purple)",
                  border: "4px solid var(--bg-secondary)",
                  boxShadow: `0 0 12px ${
                    item.category === "work"
                      ? "var(--neon-green)"
                      : item.category === "education"
                      ? "var(--neon-cyan)"
                      : "var(--neon-purple)"
                  }`,
                }}
              />

              {/* Timeline Card */}
              <div
                className="card-cyber"
                style={{
                  padding: "28px",
                  background: "rgba(13, 21, 38, 0.7)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                      }}
                    >
                      {item.role}
                    </h3>
                    <p
                      style={{
                        color:
                          item.category === "work"
                            ? "var(--neon-green)"
                            : item.category === "education"
                            ? "var(--neon-cyan)"
                            : "var(--neon-purple)",
                        fontSize: "0.95rem",
                        marginTop: "2px",
                        fontFamily: "var(--font-geist-mono), monospace",
                      }}
                    >
                      {item.institution} •{" "}
                      <span style={{ color: "var(--text-muted)" }}>{item.location}</span>
                    </p>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.8rem",
                      padding: "4px 12px",
                      borderRadius: "100px",
                      background: "rgba(255,255,255,0.05)",
                      color: "var(--text-secondary)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                <p
                  style={{
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    fontSize: "0.95rem",
                    marginBottom: item.points ? "12px" : "18px",
                  }}
                >
                  {item.description}
                </p>

                {item.points && (
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "0 0 18px 0",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    {item.points.map((pt, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "8px",
                          color: "var(--text-muted)",
                          fontSize: "0.9rem",
                          lineHeight: 1.5,
                        }}
                      >
                        <span style={{ color: "var(--neon-cyan)" }}>▹</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tag-green"
                      style={{ fontSize: "0.75rem", padding: "3px 10px" }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience {
            padding: 60px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
