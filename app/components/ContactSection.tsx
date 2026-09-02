"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/akhmad.muztahid@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(formData))
      });
      
      if (response.ok) {
        setFormStatus("success");
        form.reset();
        setTimeout(() => setFormStatus("idle"), 3000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setFormStatus("idle");
      alert("Error sending message. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: "100px 24px",
        background: "var(--bg-secondary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ marginBottom: "60px", textAlign: "center" }}>
          <p className="section-label">{"< Get In Touch />"}</p>
          <h2 className="section-title">
            Contact <span style={{ color: "var(--neon-purple)" }}>Me</span>
          </h2>
          <div style={{ width: "60px", height: "4px", background: "var(--neon-purple)", margin: "24px auto", borderRadius: "2px" }} />
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", marginTop: "24px" }}>
            Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div
          className="card-cyber"
          style={{
            padding: "40px",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.8s ease",
            borderTop: "4px solid var(--neon-purple)",
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="form-grid">
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", color: "var(--neon-cyan)" }}>Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="John Doe"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "12px 16px",
                    color: "var(--text-primary)",
                    outline: "none",
                    fontFamily: "var(--font-geist-sans), sans-serif",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) => e.target.style.borderColor = "var(--neon-cyan)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border-subtle)"}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", color: "var(--neon-cyan)" }}>Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "12px 16px",
                    color: "var(--text-primary)",
                    outline: "none",
                    fontFamily: "var(--font-geist-sans), sans-serif",
                    transition: "border-color 0.3s ease",
                  }}
                  onFocus={(e) => e.target.style.borderColor = "var(--neon-cyan)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border-subtle)"}
                />
              </div>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.85rem", color: "var(--neon-cyan)" }}>Message</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Hello, I'd like to talk about..."
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "4px",
                  padding: "12px 16px",
                  color: "var(--text-primary)",
                  outline: "none",
                  fontFamily: "var(--font-geist-sans), sans-serif",
                  resize: "vertical",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--neon-cyan)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border-subtle)"}
              />
            </div>

            <button
              type="submit"
              disabled={formStatus === "submitting" || formStatus === "success"}
              className="btn-primary"
              style={{
                alignSelf: "flex-start",
                marginTop: "16px",
                borderColor: formStatus === "success" ? "var(--neon-green)" : "var(--neon-purple)",
                color: formStatus === "success" ? "var(--neon-green)" : "var(--neon-purple)",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {formStatus === "idle" && "Send Message"}
                {formStatus === "submitting" && "Sending..."}
                {formStatus === "success" && (
                  <>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Sent Successfully
                  </>
                )}
              </span>
            </button>
          </form>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #contact {
            padding: 60px 16px !important;
          }
          .form-grid {
            grid-template-columns: 1fr !important;
          }
          .card-cyber {
            padding: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
