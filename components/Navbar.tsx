"use client";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { person } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px", height: 64,
        background: scrolled ? "var(--nav-blur)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      {/* Logo */}
      <a href="#hero"
        style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700,
          color: "var(--accent)", letterSpacing: "0.18em", textDecoration: "none" }}>
        {person.initials}
      </a>

      {/* Links */}
      <ul style={{ display: "flex", gap: 36, listStyle: "none", margin: 0, padding: 0 }}>
        {links.map((l) => (
          <li key={l.href} className="hide-mobile">
            <a href={l.href} className={`nav-link${active === l.href.slice(1) ? " active" : ""}`}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* <ThemeToggle /> */}
        <div className="hide-mobile" style={{
          fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em",
          color: "var(--green)", border: "1px solid rgba(74,222,128,0.25)",
          padding: "4px 10px", borderRadius: 2, display: "flex", alignItems: "center", gap: 6,
        }}>
          <span style={{ position: "relative", display: "inline-flex" }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%", background: "var(--green)",
              display: "block",
            }} />
            <span className="ping" style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              background: "var(--green)", opacity: 0.5,
            }} />
          </span>
          AVAILABLE
        </div>
      </div>
    </nav>
  );
}
