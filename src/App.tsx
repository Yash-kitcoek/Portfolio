import { Toaster } from "./components/ui/sonner";
import { Navbar } from "./components/portfolio/Navbar";
import { Hero } from "./components/portfolio/Hero";
import { Stats } from "./components/portfolio/Stats";
import { About } from "./components/portfolio/About";
import { Approach } from "./components/portfolio/Approach";
import { Education } from "./components/portfolio/Education";
import { Experience } from "./components/portfolio/Experience";
import { Skills } from "./components/portfolio/Skills";
import { Projects } from "./components/portfolio/Projects";
import { Certifications } from "./components/portfolio/Certifications";
import { Contact } from "./components/portfolio/Contact";
import { Footer } from "./components/portfolio/Footer";
import { BackToTop } from "./components/portfolio/BackToTop";
import { ThemePicker } from "./components/portfolio/ThemePicker";

export default function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Approach />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <ThemePicker />
      <Toaster />
    </div>
  );
}
