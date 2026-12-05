"use client";
import { useState } from "react";
import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

function Card({ p, small }: { p: Project; small?: boolean }) {
  return (
    <article className={`p${small ? " small" : ""}`} style={{ ["--a" as string]: p.accent }}>
      <div>
        <div className="yr">{p.year}</div>
        <h3>{p.name}</h3>
        <div className="tag">{p.tagline}</div>
        <ul className="badges">{p.badges.map((b) => <li key={b}>{b}</li>)}</ul>
        <div className="links">
          {p.live && <a className="go" href={p.live} target="_blank" rel="noopener">Open live site</a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener">View code</a>}
          {!p.live && !p.github && <span className="wip">Private repo — happy to walk through it</span>}
        </div>
      </div>
      <div>
        <p className="desc" style={small ? { marginTop: 14 } : undefined}>{p.desc}</p>
        <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </article>
  );
}

const tags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.badges)))].filter(
  (t) => t === "All" || projects.filter((p) => p.badges.includes(t)).length > 1
);

export function Projects() {
  const [cur, setCur] = useState("All");
  const f = projects.filter((p) => cur === "All" || p.badges.includes(cur));
  const feat = f.filter((p) => p.featured);
  const min = f.filter((p) => !p.featured);
  return (
    <section className="band" id="projects">
      <div className="wrap">
        <div className="head">
          <div>
            <h2>Things I&apos;ve built on my own time</h2>
            <p>Mostly backend pipelines and AI tooling — the parts users never see, until they break.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {tags.map((t) => (
              <button type="button" key={t} aria-pressed={t === cur} onClick={() => setCur(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="plist">{feat.map((p) => <Card key={p.name} p={p} />)}</div>
        {min.length > 0 && <h3 className="more">Smaller builds</h3>}
        <div className="minor">{min.map((p) => <Card key={p.name} p={p} small />)}</div>
      </div>
    </section>
  );
}
