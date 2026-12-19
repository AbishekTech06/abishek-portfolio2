import { Background } from "./components/Background";
import { BackToTop } from "./components/BackToTop";
import { CustomCursor } from "./components/CustomCursor";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ScrollProgress } from "./components/ScrollProgress";
import { useTheme } from "./hooks/useTheme";
import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Hero } from "./sections/Hero";
import { Internships } from "./sections/Internships";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <Background />
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Internships />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CustomCursor />
    </>
  );
}
