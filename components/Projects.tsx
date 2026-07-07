import { Reveal } from "./Reveal";
import { projects } from "@/lib/data";

function GithubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" style={{
      padding: "110px 0",
      background: "var(--bg-2)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div className="container">
        <Reveal>
          <div className="section-label">Projects</div>
          <h2 className="t-section" style={{ marginBottom: 16 }}>What I&apos;ve Built</h2>
          <p className="t-body" style={{ marginBottom: 64, maxWidth: 520 }}>
            A mix of production AI tools, media infrastructure, and real-time systems — each solving a real problem.
          </p>
        </Reveal>

        {/* ── FEATURED (large cards) ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 24 }}>
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <div
                className="card card-lift-md"
                style={{
                  position: "relative", overflow: "hidden",
                  padding: "44px 48px",
                }}
              >
                {/* Top color bar on hover */}
                <div className="project-top-bar"
                  style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />

                {/* Large faded number */}
                <div aria-hidden style={{
                  position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)",
                  fontFamily: "var(--font-outfit)", fontWeight: 900,
                  fontSize: 160, lineHeight: 1, color: "transparent",
                  WebkitTextStroke: `1px rgba(${p.accent === "#00d2ff" ? "0,210,255" : p.accent === "#a855f7" ? "168,85,247" : "94,234,212"},0.06)`,
                  userSelect: "none", pointerEvents: "none",
                }}>
                  {p.num}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 32, position: "relative", zIndex: 1 }}
                  className="featured-inner">
                  <div>
                    {/* Badges */}
                    <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
                      {p.badges.map((b) => (
                        <span key={b} className="badge"
                          style={b === "Live" ? { color: "var(--green)", background: "rgba(74,222,128,0.08)", borderColor: "rgba(74,222,128,0.2)" } : {}}>
                          {b}
                        </span>
                      ))}
                    </div>

                    <h3 style={{
                      fontFamily: "var(--font-outfit)", fontWeight: 900,
                      fontSize: "clamp(28px,3vw,42px)", color: "var(--text)",
                      letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 6,
                    }}>
                      {p.name}
                    </h3>
                    <div style={{
                      fontFamily: "var(--font-mono)", fontSize: 11,
                      color: p.accent, letterSpacing: "0.1em",
                      textTransform: "uppercase", marginBottom: 18, opacity: 0.85,
                    }}>
                      {p.tagline}
                    </div>

                    <p className="t-body" style={{ maxWidth: 580, marginBottom: 24 }}>
                      {p.desc}
                    </p>

                    {/* Tech stack */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 28 }}>
                      {p.stack.map((t) => (
                        <span key={t} className="chip chip-accent" style={{
                          borderColor: `${p.accent}25`,
                          color: p.accent, background: `${p.accent}0d`,
                        }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                      <a href={p.github} target="_blank" rel="noopener noreferrer"
                        className="btn-ghost-sm">
                        <GithubIcon /> GitHub <span className="arrow">→</span>
                      </a>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer"
                          className="btn btn-solid" style={{ padding: "10px 20px", fontSize: 10 }}>
                          <span className="btn-inner" style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <ExternalIcon /> Live Demo
                          </span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Year tag — right side on desktop */}
                  <div className="hide-mobile" style={{
                    alignSelf: "flex-start",
                    fontFamily: "var(--font-mono)", fontSize: 10,
                    color: "var(--text-3)", letterSpacing: "0.12em",
                    writingMode: "vertical-rl", textTransform: "uppercase",
                    paddingTop: 4,
                  }}>
                    {p.year}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── REST (compact grid) ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 16 }}>
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div
                className="card card-lift"
                style={{
                  padding: "28px 30px", display: "flex",
                  flexDirection: "column", gap: 14,
                  position: "relative", overflow: "hidden",
                  height: "100%",
                }}
              >
                <div className="project-top-bar"
                  style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />

                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {p.badges.map((b) => (
                    <span key={b} className="badge" style={{ borderColor: `${p.accent}28`, color: p.accent, background: `${p.accent}0d` }}>
                      {b}
                    </span>
                  ))}
                </div>

                <div>
                  <h3 style={{
                    fontFamily: "var(--font-outfit)", fontWeight: 800,
                    fontSize: 22, color: "var(--text)",
                    letterSpacing: "-0.02em", marginBottom: 4,
                  }}>
                    {p.name}
                  </h3>
                  <div style={{
                    fontFamily: "var(--font-mono)", fontSize: 10,
                    color: p.accent, letterSpacing: "0.1em",
                    textTransform: "uppercase", opacity: 0.8,
                  }}>
                    {p.tagline}
                  </div>
                </div>

                <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.75, flexGrow: 1 }}>
                  {p.desc}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {p.stack.slice(0, 5).map((t) => (
                    <span key={t} className="chip" style={{ fontSize: 9 }}>{t}</span>
                  ))}
                  {p.stack.length > 5 && (
                    <span className="chip" style={{ fontSize: 9, color: "var(--text-3)" }}>+{p.stack.length - 5}</span>
                  )}
                </div>

                <div style={{ display: "flex", gap: 16, paddingTop: 4, borderTop: "1px solid var(--border)" }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="btn-ghost-sm">
                    <GithubIcon /> Code <span className="arrow">→</span>
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      className="btn-ghost-sm" style={{ color: "var(--green)" }}>
                      <ExternalIcon /> Live <span className="arrow">→</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .featured-inner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
