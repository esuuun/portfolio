import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ReactLenis from "lenis/react";
import ToolsThatIUse from "@/components/ToolsThatIUse";
import { MyTimeline } from "@/components/MyTimeline";
import ProjectSection from "@/components/ProjectSection";

export default function Home() {
  return (
    <main className="dark bg-background w-screen flex min-h-screen flex-col items-center justify-between overflow-hidden gap-10">
      <ReactLenis
        root
        options={{
          lerp: 0.05,
        }}
      >
        <Navbar />
        <HeroSection />
        <MyTimeline />
        <ToolsThatIUse />
        <ProjectSection />

        <footer className="w-full max-w-6xl mx-auto px-4 md:px-8 py-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-neutral-400">
          <span>&copy; 2026 Muhammad Ikhsan Kurniawan</span>
          <div className="flex items-center gap-5">
            <a
              href="mailto:ikhsan.m.kurniawan@gmail.com"
              className="hover:text-white transition-colors"
            >
              ikhsan.m.kurniawan@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/mikhsank/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/esuuun"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </footer>
      </ReactLenis>
    </main>
  );
}
