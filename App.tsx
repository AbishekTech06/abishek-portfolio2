import { lazy, Suspense } from "react";
import { Background } from "./Background";
import { BackToTop } from "./BackToTop";
import { CustomCursor } from "./CustomCursor";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { NotFound } from "./NotFound";
import { ScrollProgress } from "./ScrollProgress";
import { useTheme } from "./useTheme";
import { Hero } from "./Hero";
import { About } from "./About";
import { Skills } from "./Skills";

const Projects = lazy(() => import("./Projects").then((m) => ({ default: m.Projects })));
const Internships = lazy(() => import("./Internships").then((m) => ({ default: m.Internships })));
const Education = lazy(() => import("./Education").then((m) => ({ default: m.Education })));
const Certifications = lazy(() => import("./Certifications").then((m) => ({ default: m.Certifications })));
const Contact = lazy(() => import("./Contact").then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import("./Footer").then((m) => ({ default: m.Footer })));

function isHomePath() {
  const path = window.location.pathname;
  return path === "/" || path === "/index.html";
}

export default function App() {
  const { theme, toggle } = useTheme();

  if (!isHomePath()) {
    return (
      <>
        <Background />
        <NotFound />
      </>
    );
  }

  return (
    <>
      <LoadingScreen />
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
        <Suspense fallback={<div className="py-20 text-center text-sm text-muted">Loading section...</div>}>
          <Projects />
          <Internships />
          <Education />
          <Certifications />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <BackToTop />
      <CustomCursor />
    </>
  );
}
