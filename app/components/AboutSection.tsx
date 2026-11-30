"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "60px", textAlign: "center" }}>
          <p className="section-label">{"< Who Am I />"}</p>
          <h2 className="section-title">
            About <span style={{ color: "var(--neon-cyan)" }}>Me</span>
          </h2>
          <div style={{ width: "60px", height: "4px", background: "var(--neon-cyan)", margin: "24px auto", borderRadius: "2px" }} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left: Text Content */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.8s ease",
            }}
          >
            <p style={{ fontSize: "1.2rem", color: "var(--neon-green)", fontFamily: "var(--font-geist-mono), monospace", marginBottom: "16px" }}>
              Initialize Developer Profile...
            </p>
            <h3 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "24px" }}>
              I build bridges between <span style={{ color: "var(--neon-cyan)" }}>design</span> and <span style={{ color: "var(--neon-green)" }}>engineering</span>
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.05rem" }}>
              <p>
                Halo! Saya <span style={{ color: "var(--neon-green)" }}>Akhmad Muztahid</span>, lulusan Sarjana (S1) Teknik Informatika dari Universitas Muhammadiyah Cirebon dengan IPK 3,51, berdomisili di Cirebon, Jawa Barat.
              </p>
              <p>
                Saya memiliki minat kuat dalam pengembangan web dan aplikasi, serta pengalaman membangun sistem informasi dan aplikasi web maupun mobile menggunakan React.js, React Native, Laravel, dan PHP, serta memegang sertifikasi BNSP Junior Web Development (2025).
              </p>
              <p>
                Berpengalaman mengelola proyek dari tahap analisis kebutuhan hingga implementasi—termasuk penerapan metode MOORA pada sistem pendukung keputusan—dan siap memberikan kontribusi sebagai Web Developer.
              </p>
            </div>
            
            <div style={{ marginTop: "40px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary">
                <span>Let&apos;s Talk</span>
              </a>
              <a
                href="/cv.pdf"
                download="CV_Akhmad_Muztahid.pdf"
                className="btn-secondary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  borderColor: "rgba(0, 212, 255, 0.4)",
                  color: "var(--neon-cyan)",
                }}
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right: Visual / Stats */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.8s ease 0.2s",
            }}
          >
            <div
              className="card-cyber"
              style={{
                padding: "40px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "32px",
                background: "linear-gradient(145deg, rgba(13,21,38,0.8) 0%, rgba(10,15,30,0.9) 100%)",
              }}
            >
              <div>
                <h4 style={{ fontSize: "3rem", fontWeight: 800, color: "var(--neon-green)", lineHeight: 1 }}>3.51</h4>
                <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", marginTop: "8px" }}>GPA / IPK (4.00)</p>
              </div>
              <div>
                <h4 style={{ fontSize: "3rem", fontWeight: 800, color: "var(--neon-cyan)", lineHeight: 1 }}>2025</h4>
                <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", marginTop: "8px" }}>BNSP Junior Web Dev</p>
              </div>
              <div>
                <h4 style={{ fontSize: "3rem", fontWeight: 800, color: "var(--neon-purple)", lineHeight: 1 }}>11<span style={{ fontSize: "1.5rem" }}>+</span></h4>
                <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", marginTop: "8px" }}>Tech &amp; Tools</p>
              </div>
              <div>
                <h4 style={{ fontSize: "3rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>S1</h4>
                <p style={{ color: "var(--text-muted)", fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", marginTop: "8px" }}>Teknik Informatika</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #about {
            padding: 60px 16px !important;
          }
          .about-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .card-cyber {
            padding: 24px !important;
            gap: 20px !important;
          }
          .card-cyber h4 {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
    </section>
  );
}