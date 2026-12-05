"use client";
import { useEffect, useState } from "react";

const rungs = ["1080p", "720p", "480p", "360p"];
const ys = [60, 145, 235, 320];
const cols = ["#ff4b2b", "#fff1a8", "#ffffff", "#7fe3ff"];

function Pipeline() {
  const [reduce, setReduce] = useState(true);
  useEffect(() => setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return (
    <svg viewBox="0 0 600 380" role="img" aria-label="Animated diagram: a video moves from upload through a queue and ffmpeg into four HLS quality rungs">
      <defs>
        <path id="p0" d="M110 190 L400 190 C440 190 430 60 480 60" />
        <path id="p1" d="M110 190 L400 190 C440 190 440 145 480 145" />
        <path id="p2" d="M110 190 L400 190 C440 190 440 235 480 235" />
        <path id="p3" d="M110 190 L400 190 C440 190 430 320 480 320" />
      </defs>
      <g fill="none" stroke="#ffffff55" strokeWidth="2" strokeDasharray="4 6">
        {[0, 1, 2, 3].map((i) => <use key={i} href={`#p${i}`} />)}
      </g>
      {!reduce && [0, 1, 2, 3].flatMap((i) => [0, 1].map((k) => (
        <rect key={`${i}-${k}`} x="-10" y="-7" width="20" height="14" rx="3" fill={cols[i]}>
          <animateMotion dur="4s" repeatCount="indefinite" begin={`${(i * 0.5 + k * 2).toFixed(1)}s`} rotate="auto">
            <mpath href={`#p${i}`} />
          </animateMotion>
        </rect>
      )))}
      <rect x="16" y="158" width="94" height="64" rx="12" fill="#fff" />
      <polygon points="52,176 52,204 74,190" fill="#2340d8" />
      <text x="63" y="246" textAnchor="middle">upload</text>
      <g fill="#1a31b0" stroke="#fff" strokeWidth="2">
        <rect x="180" y="166" width="22" height="48" rx="5" />
        <rect x="208" y="166" width="22" height="48" rx="5" />
        <rect x="236" y="166" width="22" height="48" rx="5" />
      </g>
      <text x="219" y="246" textAnchor="middle">queue</text>
      <rect x="312" y="150" width="86" height="80" rx="16" fill="#fff1a8" />
      <g transform="translate(355 190)">
        <g>
          {!reduce && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite" />}
          <circle r="16" fill="none" stroke="#2340d8" strokeWidth="6" strokeDasharray="7 5" />
          <circle r="5" fill="#2340d8" />
        </g>
      </g>
      <text x="355" y="256" textAnchor="middle">ffmpeg</text>
      {rungs.map((r, i) => (
        <g key={r}>
          <rect x="480" y={ys[i] - 20} width="104" height="40" rx="10" fill="#fff" />
          <text x="532" y={ys[i] + 5} textAnchor="middle" style={{ fill: "#2340d8" }}>{r}.m3u8</text>
        </g>
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <header className="hero band" id="top">
      <div className="wrap">
        <div>
          <p className="hi">
            <span>Hi, I&apos;m <strong>Dhruv Saini</strong> — Full Stack Engineer</span>
            <span className="live"><i />SDE I at Mogi I/O</span>
          </p>
          <h1>
            <span><b>I build systems that</b></span>
            <span><b>don&apos;t break under pressure.</b></span>
          </h1>
          <p className="d">
            Full Stack Engineer crafting high-performance OTT platforms, AI-powered tools, and backend infrastructure that handles real scale — from 60 FPS mobile feeds to sub-300ms API responses.
          </p>
          <div className="cta">
            <a className="btn solid" href="#projects">See what I&apos;ve built</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <div>
          <div className="fig"><Pipeline /></div>
          <p className="figcap">Upload → queue → transcode → adaptive HLS. The kind of pipeline I ship.</p>
        </div>
      </div>
    </header>
  );
}
