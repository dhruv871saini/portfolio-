"use client";
import { useEffect, useRef, useState } from "react";
import { person, stats } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !fired.current) {
        fired.current = true;
        let i = 0; const steps = 48;
        const iv = setInterval(() => {
          i++; setN(Math.round((value * i) / steps));
          if (i >= steps) clearInterval(iv);
        }, 25);
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function Hero() {
  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "120px 48px 80px", position: "relative", overflow: "hidden" }}>

      {/* Large background letter */}
      <div aria-hidden style={{
        position: "absolute", right: "-2%", top: "5%",
        fontFamily: "var(--font-outfit)", fontWeight: 900,
        fontSize: "clamp(280px,30vw,480px)", lineHeight: 1,
        color: "transparent",
        WebkitTextStroke: "1px rgba(94,234,212,0.04)",
        userSelect: "none", pointerEvents: "none", letterSpacing: "-0.06em",
        zIndex: 0,
      }}>
        DS
      </div>

      {/* Vertical line accent */}
      <div aria-hidden style={{
        position: "absolute", left: 48, top: 120, bottom: 80,
        width: 1,
        background: "linear-gradient(to bottom, transparent, var(--border-hi) 30%, var(--border-hi) 70%, transparent)",
        zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900 }}>

        {/* Eyebrow */}
        <div className="t-label hero-anim hero-anim-1"
          style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
          {person.currentTitle} @ {person.currentCompany} &nbsp;·&nbsp; {person.tagline}
        </div>

        {/* Headline — mixed serif/sans signature */}
        <h1 className="hero-anim hero-anim-2" style={{ marginBottom: 24 }}>
          <span className="t-hero" style={{ display: "block" }}>
            I build systems
          </span>
          <span className="t-hero hero-anim hero-anim-3" style={{
            display: "block", color: "transparent",
            WebkitTextStroke: "1.5px var(--accent)",
            fontStyle: "normal",
          }}>
            that{" "}
            <span style={{
              fontFamily: "var(--font-fraunces)", fontWeight: 300,
              fontStyle: "italic",
              WebkitTextStroke: "0",
              background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              don&apos;t break
            </span>
            <span style={{ WebkitTextStroke: "1.5px var(--accent)", WebkitTextFillColor: "transparent" }}> under pressure.</span>
          </span>
        </h1>

        {/* Description */}
        <p className="t-body hero-anim hero-anim-4"
          style={{ maxWidth: 540, marginBottom: 44, color: "var(--text-2)" }}>
          Full Stack Engineer crafting{" "}
          <strong style={{ color: "var(--text)", fontWeight: 500 }}>high-performance OTT platforms</strong>,{" "}
          <strong style={{ color: "var(--text)", fontWeight: 500 }}>AI-powered tools</strong>, and backend
          infrastructure that handles real scale —{" "}
          <strong style={{ color: "var(--accent)", fontWeight: 500 }}>60 FPS mobile feeds</strong> to{" "}
          <strong style={{ color: "var(--accent)", fontWeight: 500 }}>sub-300ms API responses</strong>.
        </p>

        {/* CTAs */}
        <div className="hero-anim hero-anim-5" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 72 }}>
          <a href="#projects" className="btn btn-solid">
            <span className="btn-inner">View Projects</span>
          </a>
          <a href={`mailto:${person.email}`} className="btn btn-outline">
            Let&apos;s Talk
          </a>
          <a href="https://github.com/dhruv871saini" target="_blank" rel="noopener noreferrer"
            className="btn btn-outline" style={{ gap: 8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>

        {/* Stats row */}
        <div className="hero-anim hero-anim-6"
          style={{ display: "flex", gap: 0, paddingTop: 36, borderTop: "1px solid var(--border)", flexWrap: "wrap" }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              flex: "1 1 120px", paddingRight: 28,
              borderRight: i < stats.length - 1 ? "1px solid var(--border)" : "none",
              marginRight: i < stats.length - 1 ? 28 : 0, paddingBottom: 8,
            }}>
              <div style={{
                fontFamily: "var(--font-outfit)", fontWeight: 800,
                fontSize: "clamp(28px,3vw,44px)", lineHeight: 1,
                color: "var(--accent)", letterSpacing: "-0.03em", marginBottom: 6,
              }}>
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="t-label" style={{ fontSize: 9 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 32, left: 48,
        display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8,
        opacity: 0, animation: "heroFade 0.8s ease forwards 1.3s",
      }}>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, var(--accent), transparent)",
          animation: "scrollPulse 1.6s ease-in-out infinite" }} />
        <span className="t-label" style={{ fontSize: 9 }}>Scroll</span>
      </div>
    </section>
  );
}
