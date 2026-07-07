import { Cursor } from "@/components/Cursor";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* Background texture layers */}
      <div className="scan-bg" />
      <div className="ambient-glow" />

      <Cursor />
      <Navbar />

      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <div className="divider" />
        <About />
        <Skills />
        <Experience />
        <Projects />
        {/* <Education /> */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
