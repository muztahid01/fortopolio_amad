"use client";

import { useEffect, useRef, useState } from "react";
import { FaReact, FaHtml5, FaGithub, FaPhp, FaLaravel, FaPython, FaBootstrap } from "react-icons/fa";
import { SiNextdotjs, SiJavascript, SiGo, SiMysql } from "react-icons/si";

const skills = [
  { name: "React.js", icon: FaReact, color: "var(--neon-cyan)" },
  { name: "Next.js", icon: SiNextdotjs, color: "var(--text-primary)" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "React Native", icon: FaReact, color: "var(--neon-cyan)" },
  { name: "HTML/CSS", icon: FaHtml5, color: "#e34f26" },
  { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3" },
  { name: "Git/GitHub", icon: FaGithub, color: "#f05032" },
  { name: "PHP", icon: FaPhp, color: "#777BB4" },
  { name: "Laravel", icon: FaLaravel, color: "#FF2D20" },
  { name: "Golang", icon: SiGo, color: "#00ADD8" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
];

export default function SkillsSection() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-secondary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "60px", textAlign: "center" }}>
          <p className="section-label">{"< Tech Stack />"}</p>
          <h2 className="section-title">
            My <span style={{ color: "var(--neon-green)" }}>Skills</span>
          </h2>
          <div style={{ width: "60px", height: "4px", background: "var(--neon-green)", margin: "24px auto", borderRadius: "2px" }} />
        </div>

        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50% - 15px)); }
          }
          .marquee-content {
            display: flex;
            gap: 30px;
            width: max-content;
            animation: scroll 30s linear infinite;
          }
          .marquee-content:hover {
            animation-play-state: paused;
          }
          @media (max-width: 768px) {
            #skills {
              padding: 60px 16px !important;
            }
            .skill-card {
              width: 120px !important;
              padding: 20px 12px !important;
            }
            .skill-card svg {
              width: 40px !important;
              height: 40px !important;
              margin-bottom: 12px !important;
            }
            .skill-card span {
              font-size: 0.85rem !important;
            }
          }
        `}</style>

        <div style={{ overflow: "hidden", width: "100%", padding: "20px 0" }}>
          <div className="marquee-content">
            {[...skills, ...skills].map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="skill-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "32px 16px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "16px",
                  width: "160px",
                  aspectRatio: "1/1",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = skill.color;
                  e.currentTarget.style.transform = "scale(1.05) translateY(-5px)";
                  e.currentTarget.style.boxShadow = `0 10px 30px ${skill.color}30`;
                  e.currentTarget.style.zIndex = "10";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-subtle)";
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
                  e.currentTarget.style.zIndex = "1";
                }}
              >
                <Icon size={56} color={skill.color} style={{ marginBottom: "20px", filter: `drop-shadow(0 0 8px ${skill.color}50)` }} />
                <span style={{ fontWeight: 600, fontFamily: "var(--font-geist-mono), monospace", fontSize: "1rem", textAlign: "center" }}>
                  {skill.name}
                </span>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
