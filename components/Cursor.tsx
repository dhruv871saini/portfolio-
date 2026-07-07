"use client";
import { useEffect, useRef } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const mx = useRef(0); const my = useRef(0);
  const rx = useRef(0); const ry = useRef(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.current = e.clientX; my.current = e.clientY;
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
    };
    const enter = () => {
      if (dot.current) { dot.current.style.width = "18px"; dot.current.style.height = "18px"; dot.current.style.opacity = "0.5"; }
      if (ring.current) { ring.current.style.width = "54px"; ring.current.style.height = "54px"; ring.current.style.borderColor = "var(--accent)"; }
    };
    const leave = () => {
      if (dot.current) { dot.current.style.width = "8px"; dot.current.style.height = "8px"; dot.current.style.opacity = "1"; }
      if (ring.current) { ring.current.style.width = "34px"; ring.current.style.height = "34px"; ring.current.style.borderColor = "rgba(94,234,212,0.4)"; }
    };
    document.addEventListener("mousemove", move);
    document.querySelectorAll("a,button,[data-cursor]").forEach(el => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
    let raf: number;
    const tick = () => {
      rx.current += (mx.current - rx.current) * 0.1;
      ry.current += (my.current - ry.current) * 0.1;
      if (ring.current) { ring.current.style.left = rx.current + "px"; ring.current.style.top = ry.current + "px"; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { document.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dot} className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{ width:8, height:8, background:"var(--accent)", boxShadow:"0 0 8px var(--accent)", transition:"width 0.18s,height 0.18s,opacity 0.18s", top:0, left:0 }} />
      <div ref={ring} className="fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ width:34, height:34, border:"1.5px solid rgba(94,234,212,0.4)", transition:"width 0.28s,height 0.28s,border-color 0.28s", top:0, left:0 }} />
    </>
  );
}
