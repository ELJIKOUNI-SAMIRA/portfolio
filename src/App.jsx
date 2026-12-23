import { MotionConfig } from "motion/react";
import { About } from "./components/portfolio/About";
import { Contact } from "./components/portfolio/Contact";
import { Education } from "./components/portfolio/Education";
import { Experience } from "./components/portfolio/Experience";
import { Footer } from "./components/portfolio/Footer";
import { Hero } from "./components/portfolio/Hero";
import { Navbar } from "./components/portfolio/Navbar";
import { Projects } from "./components/portfolio/Projects";
import { Skills } from "./components/portfolio/Skills";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
