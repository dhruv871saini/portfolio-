export function Navbar() {
  return (
    <nav>
      <div className="wrap">
        <a className="mono" href="#top" aria-label="Back to top">DS</a>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Say hello</a></li>
        </ul>
      </div>
    </nav>
  );
}
