"use client";
import { useRef, useState } from "react";
import { person } from "@/lib/data";

export function Contact() {
  const [msg, setMsg] = useState("");
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const toast = (m: string) => {
    setMsg(m); setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 2200);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); toast("Email copied"); }
    catch { toast(person.email); }
  };
  return (
    <>
      <footer className="band" id="contact">
        <div className="wrap">
          <h2>Got a system that needs to hold up? Let&apos;s talk.</h2>
          <div className="row">
            <button className="btn solid" onClick={copy}>Copy my email</button>
            <a className="btn" href={`mailto:${person.email}`}>Send an email</a>
          </div>
          <div className="contacts">
            <div><span>Email</span><b>{person.email}</b></div>
            <div><span>Phone</span><b style={{ whiteSpace: "nowrap" }}>{person.phone}</b></div>
            <div><span>LinkedIn</span><a href={person.linkedin} target="_blank" rel="noopener">dhruv-saini</a></div>
            <div><span>GitHub</span><a href={person.github} target="_blank" rel="noopener">dhruv871saini</a></div>
          </div>
          <p className="fine">Dhruv Saini · Based in India · Built by hand, with a lot of coffee.</p>
        </div>
      </footer>
      <div className={`toast${on ? " on" : ""}`} role="status" aria-live="polite">{msg}</div>
    </>
  );
}
