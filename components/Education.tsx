import { Reveal } from "./Reveal";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" style={{ padding: "110px 0" }}>
      <div className="container">
        <Reveal>
          <div className="section-label">Education</div>
          <h2 className="t-section" style={{ marginBottom: 56 }}>Background</h2>
        </Reveal>

        {education.map((e, i) => (
          <Reveal key={i} delay={0.08}>
            <div className="card" style={{
              padding: "40px 44px", display: "flex",
              alignItems: "flex-start", gap: 36,
              position: "relative", overflow: "hidden",
            }}>
              {/* Rainbow top bar */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: "linear-gradient(90deg, var(--accent), var(--accent-2), var(--purple), transparent)",
              }} />

              <div style={{ fontSize: 52, opacity: 0.75, flexShrink: 0, lineHeight: 1 }}>🎓</div>

              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontFamily: "var(--font-outfit)", fontWeight: 800,
                  fontSize: 28, color: "var(--text)",
                  letterSpacing: "-0.02em", marginBottom: 6,
                }}>
                  {e.degree}
                </h3>
                <div style={{ fontSize: 15, fontWeight: 500, color: "var(--accent)", marginBottom: 6 }}>
                  {e.school}
                </div>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 11,
                  color: "var(--text-3)", letterSpacing: "0.1em",
                  marginBottom: 14,
                }}>
                  {e.period}
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {e.focus.split(", ").map((f) => (
                    <span key={f} className="chip">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
