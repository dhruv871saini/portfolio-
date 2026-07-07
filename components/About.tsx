import { Reveal } from "./Reveal";
import { person } from "@/lib/data";

export function About() {
  const rows = [
    ["name", `"${person.name}"`],
    ["role", `"${person.currentTitle}"`],
    ["company", `"${person.currentCompany}"`],
    ["focus", `"OTT · AI · Backend"`],
    ["location", `"${person.location}"`],
    ["stack", `["React Native", "Node.js", "TypeScript", "AWS"]`],
    ["available", "true"],
  ];

  return (
    <section id="about" style={{ padding: "110px 0" }}>
      <div className="container">
        <Reveal>
          <div className="section-label">About</div>
          <h2 className="t-section" style={{ marginBottom: 56 }}>
            Who I Am
          </h2>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}
          className="about-grid">
          <Reveal delay={0.05}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p className="t-body">
                I&apos;m a{" "}
                <strong style={{ color: "var(--text)", fontWeight: 600 }}>Full Stack Software Engineer</strong>{" "}
                with a deep focus on OTT platforms, media infrastructure, and AI-powered applications.
                Currently shipping production features at{" "}
                <strong style={{ color: "var(--accent)", fontWeight: 500 }}>Mogi I/O</strong>.
              </p>
              <p className="t-body">
                My work spans the full stack — buttery-smooth{" "}
                <strong style={{ color: "var(--text)", fontWeight: 500 }}>React Native mobile feeds</strong>{" "}
                at 60 FPS, to{" "}
                <strong style={{ color: "var(--text)", fontWeight: 500 }}>event-driven backend microservices</strong>{" "}
                coordinated through Redis and AWS SQS. I treat every millisecond of latency like it matters to a real user — because it does.
              </p>
              <p className="t-body">
                Beyond my day job, I build AI products: an{" "}
                <strong style={{ color: "var(--accent)", fontWeight: 500 }}>LLM-powered resume optimizer</strong>{" "}
                with a Gemini → Groq → Ollama fallback chain, and a{" "}
                <strong style={{ color: "var(--accent)", fontWeight: 500 }}>RAG system for chatting with codebases</strong>.
                I&apos;m actively positioning as an AI-powered backend engineer.
              </p>

              {/* Quick facts */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 32px",
                marginTop: 8, paddingTop: 24, borderTop: "1px solid var(--border)",
              }}>
                {[
                  ["Focus", "OTT & Media Platforms"],
                  ["Stack", "Node.js · React Native · TS"],
                  ["AI", "LLM Pipelines · RAG · Embeddings"],
                  ["Cloud", "AWS SQS · S3 · EC2 · GCP"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="t-label" style={{ fontSize: 9, marginBottom: 3 }}>{k}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-2)" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="terminal">
              <div className="terminal-bar">
                <span className="dot" style={{ background: "#ff5f57" }} />
                <span className="dot" style={{ background: "#febc2e" }} />
                <span className="dot" style={{ background: "#28c840" }} />
                <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-3)" }}>
                  dhruv.config.ts
                </span>
              </div>
              <div style={{ padding: "20px 22px", fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 1.9 }}>
                <span style={{ color: "var(--text-3)" }}>// engineer.config</span><br />
                <br />
                <span style={{ color: "var(--accent-2)" }}>export const </span>
                <span style={{ color: "var(--green)" }}>config </span>
                <span style={{ color: "var(--text-3)" }}>= {"{"}</span><br />
                {rows.map(([k, v]) => (
                  <span key={k} style={{ display: "block", paddingLeft: 18 }}>
                    <span style={{ color: "var(--accent)" }}>{k}</span>
                    <span style={{ color: "var(--text-3)" }}>: </span>
                    <span style={{ color: k === "available" ? "var(--green)" : "#f6ad55" }}>{v}</span>
                    <span style={{ color: "var(--text-3)" }}>,</span>
                  </span>
                ))}
                <span style={{ color: "var(--text-3)" }}>{"}"}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
