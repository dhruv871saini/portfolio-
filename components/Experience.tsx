import { highlights } from "@/lib/data";

export function Experience() {
  return (
    <section className="band" id="work">
      <div className="wrap">
        <div className="head">
          <div>
            <h2>Where I&apos;m shipping right now</h2>
            <p>One year in production, on a streaming platform where every millisecond shows up on someone&apos;s screen.</p>
          </div>
        </div>
        <div className="job">
          <aside className="jobside">
            <h3><a href="https://mogi.io" target="_blank" rel="noopener">Mogi I/O</a><span className="now">Current</span></h3>
            <div className="role">Software Development Engineer I</div>
            <div className="when">Apr 2025 – Present</div>
            <p>Building scalable OTT infrastructure, high-performance React Native feeds, and async backend systems for a media streaming platform.</p>
          </aside>
          <div className="hl">
            {highlights.map((h) => (
              <div className="h" key={h.title}>
                <span className="m">{h.metric}</span>
                <h4>{h.title}</h4>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
