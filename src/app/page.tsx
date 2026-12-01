import Header from "@/components/ui/Header";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingDock from "@/components/ui/FloatingDock";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-terminal-bg text-terminal-text overflow-x-hidden pb-24">
      <Header />
      <ScrollProgress />
      <FloatingDock />

      {/* Exact Original Portfolio Section Order */}
      <main className="relative z-10 w-full">
        <Hero />
        <div className="max-w-7xl mx-auto px-2">
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Achievements />
          <Contact />
        </div>
      </main>

      {/* Footer matching original structure */}
      <footer className="relative z-10 py-12 border-t border-terminal-border text-center text-xs font-mono text-terminal-muted bg-terminal-bg select-none">
        <div className="max-w-7xl mx-auto px-6">
          <p>
            © {new Date().getFullYear()} {"//"} KANCHARLA LAKSHMI VYSHNAVI. ALL RIGHTS RESERVED.
          </p>
          <p className="mt-2 text-[10px] text-terminal-muted">
            B.TECH CSE (ARTIFICIAL INTELLIGENCE) {"//"} PORTFOLIO
          </p>
        </div>
      </footer>
    </div>
  );
}
