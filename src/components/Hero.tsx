import React from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import HeroContentMotion from "./HeroContentMotion";
import HeroMediaStage from "./HeroMediaStage";

interface HeroProps {
  name: string;
  title: string;
}

const Hero = ({ name }: HeroProps) => {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 lg:pt-32 pb-12 sm:pb-16 lg:pb-14 overflow-hidden bg-[var(--bg-base)]"
    >
      {/* Subtle Warm Editorial Paper Grid & Soft Cobalt Ambient Depth */}
      <div
        className="absolute inset-0 ocean-grid-bg opacity-65 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-20 dark:opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #0077B6 0%, #90E0EF 42%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT 7 COLUMNS — Choreographed Silk Entrance Clarity Stack */}
          <HeroContentMotion name={name} />

          {/* RIGHT 5 COLUMNS — Compact Architectural Editorial Portrait & 8s Reel Frame */}
          <div className="lg:col-span-5">
            <HeroMediaStage />
          </div>
        </div>

        {/* Minimal Desktop Scroll Cue into Chapter 01 · About */}
        <div className="hidden lg:flex justify-center pt-8">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors focus-ring"
          >
            <span>Scroll to explore</span>
            <ChevronDownIcon className="w-3.5 h-3.5 ocean-scroll-cue" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
