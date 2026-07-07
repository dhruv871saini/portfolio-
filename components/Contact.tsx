import { Reveal } from "./Reveal";
import { person } from "@/lib/data";

const contactLinks = [
  {
    label: "Email",
    value: person.email,
    href: `mailto:${person.email}`,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "dhruv-saini",
    href: person.linkedin,
    external: true,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "dhruv871saini",
    href: person.github,
    external: true,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    value: person.phone,
    href: `tel:${person.phone.replace(/\s/g, "")}`,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" style={{
      padding: "110px 0",
      background: "var(--bg-2)",
      borderTop: "1px solid var(--border)",
    }}>
      <div className="container">
        <div style={{ maxWidth: 720 }}>
          <Reveal>
            <div className="section-label">Contact</div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 style={{
              fontFamily: "var(--font-outfit)", fontWeight: 800,
              fontSize: "clamp(44px,6vw,90px)", lineHeight: 0.95,
              letterSpacing: "-0.04em", marginBottom: 24,
            }}>
              <span style={{ color: "var(--text)" }}>Let&apos;s{" "}</span>
              <span style={{
                fontFamily: "var(--font-fraunces)", fontWeight: 300,
                fontStyle: "italic",
                background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                build
              </span>
              <br />
              <span style={{ color: "var(--text)" }}>something great.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="t-body" style={{ marginBottom: 48, maxWidth: 480 }}>
              Open to SDE roles, freelance projects, and conversations about
              performance engineering, OTT platforms, and AI-powered systems.
            </p>
          </Reveal>

          {/* Contact cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: 12 }}>
            {contactLinks.map((c, i) => (
              <Reveal key={c.label} delay={0.1 + i * 0.06}>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="card contact-card"
                  style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "18px 20px", textDecoration: "none",
                    transition: "border-color 0.25s, transform 0.25s, background 0.25s",
                  }}
                >
                  <span style={{ color: "var(--accent)", flexShrink: 0 }}>{c.icon}</span>
                  <div>
                    <div style={{
                      fontFamily: "var(--font-mono)", fontSize: 9,
                      color: "var(--text-3)", letterSpacing: "0.14em",
                      textTransform: "uppercase", marginBottom: 2,
                    }}>
                      {c.label}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-2)" }}>
                      {c.value}
                    </div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "var(--text-3)", fontSize: 12 }}>→</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{
      padding: "20px 48px",
      borderTop: "1px solid var(--border)",
      display: "flex", alignItems: "center",
      justifyContent: "space-between",
      background: "var(--bg)",
      position: "relative", zIndex: 1,
    }}>
      <span style={{
        fontFamily: "var(--font-mono)", fontSize: 10,
        color: "var(--text-3)", letterSpacing: "0.08em",
      }}>
        © {new Date().getFullYear()} Dhruv Saini
      </span>
      <span style={{
        fontFamily: "var(--font-mono)", fontWeight: 700,
        fontSize: 13, color: "var(--accent)", letterSpacing: "0.15em",
      }}>
        DS
      </span>
      <span style={{
        fontFamily: "var(--font-mono)", fontSize: 10,
        color: "var(--text-3)", letterSpacing: "0.08em",
      }}>
        Built with Next.js
      </span>
    </footer>
  );
}
