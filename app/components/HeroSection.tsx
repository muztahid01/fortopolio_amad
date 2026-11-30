"use client";

import { useEffect, useRef, useState } from "react";

const roles = [
  "Web Developer",
  "Frontend Developer",
  "React.js & React Native",
  "Laravel Developer",
];

function TypingEffect() {
  const [displayed, setDisplayed] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 60 : 110;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(currentRole.slice(0, charIndex + 1));
        if (charIndex + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        } else {
          setCharIndex((c) => c + 1);
        }
      } else {
        setDisplayed(currentRole.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
          setCharIndex(0);
        } else {
          setCharIndex((c) => c - 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <span>
      <span style={{ color: "var(--neon-cyan)" }}>{displayed}</span>
      <span
        style={{
          display: "inline-block",
          width: "3px",
          height: "1.2em",
          background: "var(--neon-green)",
          marginLeft: "2px",
          verticalAlign: "text-bottom",
          animation: "blink 1s step-end infinite",
        }}
      />
    </span>
  );
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const colors = ["#00ff9f", "#00d4ff", "#bf00ff"];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,255,159,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(p.opacity * 255).toString(16).padStart(2, "0");
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  return (
    <section
      id="home"
      className="grid-bg"
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
        paddingTop: "88px",
        paddingBottom: "28px",
      }}
    >
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(0,255,159,0.06) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          padding: "0 24px",
          margin: "auto 0",
          zIndex: 2,
          position: "relative",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "60px",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left: Text */}
          <div>
            {/* Status badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                background: "rgba(0,255,159,0.07)",
                border: "1px solid rgba(0,255,159,0.2)",
                borderRadius: "100px",
                marginBottom: "32px",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "var(--neon-green)",
                  boxShadow: "0 0 8px var(--neon-green)",
                  animation: "pulse-glow 2s ease-in-out infinite",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--neon-green)",
                  fontFamily: "var(--font-geist-mono), monospace",
                  letterSpacing: "0.1em",
                }}
              >
                Available for work
              </span>
            </div>

            {/* Greeting */}
            <p
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                color: "var(--neon-green)",
                fontSize: "1rem",
                letterSpacing: "0.1em",
                marginBottom: "12px",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease 0.1s",
              }}
            >
              {"// Hello World, I'm"}
            </p>

            {/* Name */}
            <h1
              style={{
                fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                fontWeight: 900,
                lineHeight: 1.0,
                marginBottom: "16px",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease 0.2s",
              }}
            >
              <span style={{ color: "var(--text-primary)" }}>Akhmad</span>{" "}
              <span
                style={{
                  color: "var(--neon-green)",
                  textShadow:
                    "0 0 30px rgba(0,255,159,0.5), 0 0 60px rgba(0,255,159,0.2)",
                }}
              >
                Muztahid
              </span>
            </h1>

            {/* Role typing */}
            <div
              style={{
                fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                fontWeight: 600,
                marginBottom: "24px",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease 0.3s",
                minHeight: "2.5rem",
              }}
            >
              <TypingEffect />
            </div>

            {/* Description */}
            <p
              style={{
                maxWidth: "540px",
                lineHeight: 1.8,
                color: "var(--text-secondary)",
                fontSize: "1rem",
                marginBottom: "40px",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease 0.4s",
              }}
            >
              Lulusan Teknik Informatika Universitas Muhammadiyah Cirebon (IPK 3,51)
              &amp; pemegang sertifikasi BNSP Junior Web Development. Berpengalaman
              membangun aplikasi web dan mobile menggunakan React.js, React Native,
              Laravel, dan PHP.
            </p>

            {/* CTA Buttons */}
            <div
              className="hero-cta"
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.6s ease 0.5s",
              }}
            >
              <a
                href="#projects"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>View Projects</span>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ position: "relative", zIndex: 1 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Contact Me</span>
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

            {/* Social links */}
            <div
              className="hero-socials"
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "40px",
                opacity: mounted ? 1 : 0,
                transition: "all 0.6s ease 0.6s",
              }}
            >
              {[
                {
                  href: "https://github.com/muztahid01",
                  label: "GitHub",
                  icon: (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  ),
                },
                {
                  href: "https://www.linkedin.com/in/akhmad-muztahid-270989371/",
                  label: "LinkedIn",
                  icon: (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  ),
                },
                {
                  href: "https://instagram.com/ahmdvmzt",
                  label: "Instagram",
                  icon: (
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Avatar / Visual */}
          <div
            className="hero-avatar"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.8s ease 0.3s",
            }}
          >
            <div
              className="hero-avatar-box"
              style={{
                position: "relative",
                width: "280px",
                height: "280px",
              }}
            >
              {/* Rotating ring */}
              <div
                style={{
                  position: "absolute",
                  inset: "-12px",
                  border: "1px solid rgba(0,255,159,0.2)",
                  borderRadius: "50%",
                  animation: "float 6s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "-24px",
                  border: "1px dashed rgba(0,255,159,0.1)",
                  borderRadius: "50%",
                  animation: "float 8s ease-in-out infinite reverse",
                }}
              />

              {/* Avatar circle */}
              <div
                className="hero-avatar-circle"
                style={{
                  width: "280px",
                  height: "280px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, rgba(0,255,159,0.15) 0%, rgba(0,212,255,0.1) 50%, rgba(191,0,255,0.1) 100%)",
                  border: "2px solid rgba(0,255,159,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow:
                    "0 0 60px rgba(0,255,159,0.15), inset 0 0 60px rgba(0,255,159,0.05)",
                  animation: "pulse-glow 4s ease-in-out infinite",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/images/poto%20profil.png"
                  alt="Akhmad Muztahid"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 15%",
                    position: "relative",
                    zIndex: 1,
                  }}
                />
              </div>

              {/* Floating badges */}
              <div
                style={{
                  position: "absolute",
                  top: "-10px",
                  right: "-20px",
                  background: "var(--bg-card)",
                  border: "1px solid rgba(0,255,159,0.3)",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  animation: "float 3s ease-in-out infinite",
                }}
              >
                <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontFamily: "monospace", marginBottom: "2px" }}>IPK (S1)</p>
                <p style={{ fontSize: "1rem", fontWeight: 700, color: "var(--neon-green)" }}>3.51 / 4.00</p>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "0px",
                  left: "-30px",
                  background: "var(--bg-card)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  animation: "float 4s ease-in-out infinite 1s",
                }}
              >
                <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontFamily: "monospace", marginBottom: "2px" }}>Sertifikasi</p>
                <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--neon-cyan)" }}>BNSP Junior Web</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        aria-label="Scroll down to about section"
        className="hero-scroll-down"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          position: "relative",
          zIndex: 2,
          marginTop: "32px",
          padding: "8px 16px",
          background: "transparent",
          border: "none",
          opacity: mounted ? 0.75 : 0,
          transition: "opacity 1s ease 1s",
          animation: "float 2s ease-in-out infinite",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span
          style={{
            fontSize: "0.65rem",
            color: "var(--text-secondary)",
            fontFamily: "monospace",
            letterSpacing: "0.15em",
            whiteSpace: "nowrap",
          }}
        >
          SCROLL DOWN
        </span>
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--neon-green)" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <style>{`
        @media (max-width: 900px) {
          #home {
            padding-top: 96px !important;
            padding-bottom: 24px !important;
          }
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-avatar {
            display: flex !important;
            justify-content: center;
            order: -1;
            margin-top: 8px;
          }
          .hero-avatar-box,
          .hero-avatar-circle {
            width: 190px !important;
            height: 190px !important;
          }
          .hero-cta, .hero-socials {
            justify-content: center !important;
          }
          .hero-scroll-down {
            margin-top: 28px !important;
          }
        }
        @media (max-height: 680px) {
          .hero-scroll-down {
            margin-top: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
