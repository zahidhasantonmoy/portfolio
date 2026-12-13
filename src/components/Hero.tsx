import React from "react";
import {
  RocketLaunchIcon,
  AcademicCapIcon,
  CpuChipIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import HeroRoleCycler from "./HeroRoleCycler";
import HeroActionRow from "./HeroActionRow";
import HeroMediaStage from "./HeroMediaStage";

interface HeroProps {
  name: string;
  title: string;
}

const TRUST_FACTS = [
  { icon: RocketLaunchIcon, label: "9+ Shipped Builds" },
  { icon: AcademicCapIcon, label: "BSc CSE · BUBT" },
  { icon: CpuChipIcon, label: "Web, Mobile & AI" },
];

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT 7 COLUMNS — 4-Beat Warm Editorial Clarity Stack */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Beat 1: Calm Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs font-medium tracking-wide text-[var(--text-secondary)]">
                Available for work · Dhaka &amp; Remote
              </span>
            </div>

            {/* Beat 2: Editorial Headline + Instrument Serif Italic Specialty */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.2rem] font-extrabold tracking-tight leading-[1.04] text-[var(--text-primary)]">
                {name}
              </h1>

              <p className="text-xl sm:text-2xl lg:text-[1.85rem] text-[var(--text-secondary)] leading-snug">
                <span className="font-sans font-medium">I build effortless </span>
                <span className="text-[1.65rem] sm:text-[2rem] lg:text-[2.3rem] leading-none">
                  <HeroRoleCycler />
                </span>
              </p>

              <p className="text-sm sm:text-base lg:text-[1.0625rem] text-[var(--text-secondary)] max-w-xl leading-relaxed">
                AI Engineer &amp; Full-Stack Developer turning complex ideas into fast, reliable web platforms, mobile apps, and intelligent workflows with Next.js, Node.js, PostgreSQL, and Python.
              </p>
            </div>

            {/* Beat 3: Sculpted Pill CTAs + Direct Connect Strip */}
            <HeroActionRow />

            {/* Beat 4: Clean Hairline Proof Ribbon */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2.5 max-w-xl">
              {TRUST_FACTS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)]"
                >
                  <Icon
                    className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT 5 COLUMNS — Matte Editorial Portrait & 8s Reel Stage */}
          <div className="lg:col-span-5">
            <HeroMediaStage />
          </div>
        </div>

        {/* Minimal Desktop Scroll Cue into Chapter 01 · About */}
        <div className="hidden lg:flex justify-center pt-7">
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
