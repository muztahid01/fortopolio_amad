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
    year: "Okt 2024 - Feb 2025",
    role: "Fullstack Developer (Proyek Akademik)",
    institution: "Universitas Muhammadiyah Cirebon",
    location: "Cirebon",
    description: "Mengembangkan sistem informasi perpustakaan berbasis web dengan framework Laravel.",
    points: [
      "Membuat fitur CRUD, autentikasi pengguna, dan manajemen transaksi peminjaman buku.",
      "Menyelesaikan proyek sesuai timeline dengan dokumentasi sistem yang terstruktur.",
    ],
    skills: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Git"],
    category: "work",
  },
  {
    year: "Jan 2024 - Apr 2024",
    role: "Game Developer (Proyek Kampus)",
    institution: "Universitas Muhammadiyah Cirebon",
    location: "Cirebon",
    description: "Mendesain dan mengimplementasikan permainan interaktif berbasis algoritma koordinat.",
    points: [
      "Mendesain papan permainan dan posisi ular serta tangga menggunakan koordinat grid.",
      "Mengimplementasikan logika permainan (lempar dadu, giliran pemain, menang/kalah).",
      "Menambahkan antarmuka grafis dengan Tkinter / Pygame agar lebih interaktif.",
      "Menguji dan memperbaiki bug dalam sistem pergerakan pemain.",
    ],
    skills: ["Python", "Pygame", "Tkinter", "Algorithm & Logic"],
    category: "work",
  },
  {
    year: "Jul 2024 - Mei 2025",
    role: "Anggota Divisi",
    institution: "Himasantika (Himpunan Mahasiswa)",
    location: "Cirebon",
    description: "Berpartisipasi aktif dalam kegiatan organisasi mahasiswa jurusan Informatika.",
    points: [
      "Berpartisipasi dalam kepanitiaan seminar, workshop, dan kegiatan akademik.",
      "Aktif dalam rapat koordinasi, diskusi, dan pengambilan keputusan organisasi.",
      "Menjalin komunikasi dan kerja sama erat dengan sesama anggota dan sivitas akademika.",
    ],
    skills: ["Leadership", "Teamwork", "Communication", "Event Organizing"],
    category: "organization",
  },
  {
    year: "Okt 2022 - Nov 2026 (Perkiraan)",
    role: "S1 Teknik Informatika (Semester 6)",
    institution: "Universitas Muhammadiyah Cirebon",
    location: "Cirebon",
    description: "Fokus pada pengembangan sistem informasi, rekayasa perangkat lunak, algoritma, dan teknologi web.",
    points: [
      "IPK: 3.20 / 4.00",
      "Aktif dalam proyek sistem informasi, sistem pendukung keputusan (SPK), dan riset kecerdasan komputasional.",
    ],
    skills: ["Sistem Informasi", "Algoritma & Struktur Data", "Web Tech", "SPK"],
    category: "education",
  },
  {
    year: "Jul 2018 - Jun 2021",
    role: "Jurusan IPA",
    institution: "SMAN 1 Arjawinangun",
    location: "Cirebon",
    description: "Menyelesaikan pendidikan menengah atas dengan minat kuat di bidang sains dan teknologi komputer.",
    points: ["Nilai Rata-rata: 7.50 / 10.00"],
    skills: ["Logic", "Mathematics", "Science"],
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
