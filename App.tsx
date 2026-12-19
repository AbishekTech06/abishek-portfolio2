import { Background } from "./Background";
import { BackToTop } from "./BackToTop";
import { CustomCursor } from "./CustomCursor";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ScrollProgress } from "./ScrollProgress";
import { useTheme } from "./useTheme";
import { About } from "./About";
import { Certifications } from "./Certifications";
import { Contact } from "./Contact";
import { Education } from "./Education";
import { Hero } from "./Hero";
import { Internships } from "./Internships";
import { Projects } from "./Projects";
import { Skills } from "./Skills";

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
