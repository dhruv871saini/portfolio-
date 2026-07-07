import { Reveal } from "./Reveal";
import { skills } from "@/lib/data";

const allTech = [
  "React Native",
  "Node.js",
  "TypeScript",
  "Next.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "AWS SQS",
  "AWS S3",
  "Docker",
  "Kubernetes",
  "HLS",
  "FFmpeg",
  "RabbitMQ",
  "Gemini API",
  "Groq",
  "Ollama",
  "ChromaDB",
  "RAG",
  "Puppeteer",
  "Socket.io",
  "Express.js",
  "Tailwind CSS",
];

export function Skills() {
  const doubled = [...allTech, ...allTech];

  return (
    <section
      id="skills"
      style={{
        padding: "110px 0",
        background: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Scrolling tech ticker */}
      <div
        className="ticker-wrap"
        style={{
          marginBottom: 80,
          padding: "16px 0",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="ticker-inner">
          {doubled.map((t, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--text-3)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "0 28px",
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              {t}
              <span
                style={{
                  marginLeft: 28,
                  color: "var(--border-hi)",
                }}
              >
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal>
          <div className="section-label">Skills</div>
          <h2 className="t-section" style={{ marginBottom: 56 }}>
            What I Work With
          </h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 2,
            alignItems: "stretch",
          }}
        >
          {skills.map((s, i) => (
            <Reveal
              key={s.category}
              delay={i * 0.06}
              style={{ height: "100%" }}
            >
              <div
                className="card card-lift skill-card"
                style={{
                  padding: "28px 30px",
                  position: "relative",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span className="skill-accent-bar" aria-hidden />

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 18,
                      color: "var(--accent)",
                      lineHeight: 1,
                    }}
                  >
                    {s.icon}
                  </span>

                  <h3
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontWeight: 700,
                      fontSize: 15,
                      color: "var(--text)",
                    }}
                  >
                    {s.category}
                  </h3>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    alignContent: "flex-start",
                    flex: 1,
                  }}
                >
                  {s.items.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}