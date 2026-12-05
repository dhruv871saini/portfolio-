"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function Count({ value, run }: { value: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    const t0 = performance.now();
    let id = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [run, value]);
  return <em style={{ fontStyle: "normal" }}>{n}</em>;
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="stats band" style={{ paddingBlock: "clamp(32px,4vw,52px)" }}>
      <div className="wrap" ref={ref}>
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <strong><Count value={s.value} run={run} /><small>{s.suffix}</small></strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
