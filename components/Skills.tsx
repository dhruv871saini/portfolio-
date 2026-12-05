import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <div className="head">
          <div>
            <h2>What I work with</h2>
            <p>From the React Native feed down to the queue that feeds it.</p>
          </div>
        </div>
        <div className="sk">
          {skills.map((s) => (
            <div key={s.category}>
              <h3>{s.category}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="edu">
          <div className="cap">BCA</div>
          <div>
            <h3>Bachelor of Computer Applications</h3>
            <p>Indira Gandhi National Open University (IGNOU) · Jul 2022 – Jul 2025</p>
            <p>Computer Science, Data Structures, Web Development</p>
          </div>
        </div>
      </div>
    </section>
  );
}
