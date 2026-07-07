import { Reveal } from "./Reveal";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" style={{ padding: "110px 0" }}>
      <div className="container">
        <Reveal>
          <div className="section-label">Experience</div>
          <h2 className="t-section" style={{ marginBottom: 64 }}>
            Where I&apos;ve Worked
          </h2>
        </Reveal>

        {experience.map((exp, idx) => (
          <Reveal key={idx} delay={0.08}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr",
              gap: "0 64px",
              paddingBottom: 64,
              borderBottom: "1px solid var(--border)",
              marginBottom: 64,
            }}
              className="exp-grid"
            >
              {/* Left col */}
              <div style={{ paddingTop: 4 }}>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 10,
                  color: "var(--text-3)", letterSpacing: "0.1em",
                  marginBottom: 10, lineHeight: 1.6,
                }}>
                  {exp.period}
                </div>
                <div style={{
                  fontFamily: "var(--font-outfit)", fontWeight: 800,
                  fontSize: 22, color: "var(--accent)",
                  letterSpacing: "-0.02em", marginBottom: 4,
                }}>
                  {exp.company}
                </div>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 10,
                  color: "var(--text-3)", letterSpacing: "0.12em",
                  textTransform: "uppercase", marginBottom: 14,
                }}>
                  {exp.role}
                </div>
                {exp.current && (
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontFamily: "var(--font-mono)", fontSize: 9,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    color: "var(--green)", padding: "4px 10px",
                    border: "1px solid rgba(74,222,128,0.25)",
                    background: "rgba(74,222,128,0.06)",
                  }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
                    Current
                  </span>
                )}
              </div>

              {/* Right col */}
              <div>
                <p style={{
                  fontFamily: "var(--font-outfit)", fontWeight: 600,
                  fontSize: 18, color: "var(--text)",
                  marginBottom: 28, lineHeight: 1.5,
                }}>
                  {exp.summary}
                </p>

                {/* Highlight cards grid */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: 12, marginBottom: 28,
                }}>
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="card card-lift-sm" style={{
                      padding: "16px 18px", position: "relative", overflow: "hidden",
                    }}>
                      {/* Metric pill top-right */}
                      <span style={{
                        position: "absolute", top: 12, right: 12,
                        fontFamily: "var(--font-mono)", fontSize: 9,
                        letterSpacing: "0.08em",
                        color: "var(--accent)", background: "var(--accent-dim)",
                        border: "1px solid rgba(94,234,212,0.15)",
                        padding: "2px 7px", borderRadius: 2,
                      }}>
                        {h.metric}
                      </span>

                      <div style={{
                        fontFamily: "var(--font-outfit)", fontWeight: 700,
                        fontSize: 13, color: "var(--text)",
                        marginBottom: 6, paddingRight: 72,
                      }}>
                        {h.title}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
                        {h.desc}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Perf pills */}
                <div className="perf-row">
                  {["↓85% API Latency", "60 FPS Native", "<200ms Writes", "↓50% Payload", "AWS SQS Async", "Redis Cache Layer"].map((p) => (
                    <span key={p} className="perf-chip">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}
