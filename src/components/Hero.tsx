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
      className="relative pt-24 sm:pt-28 lg:pt-28 pb-12 sm:pb-16 lg:pb-14 overflow-hidden bg-[var(--bg-base)]"
    >
      {/* Subtle Coolors Ocean Bathymetry Atmosphere */}
      <div
        className="absolute inset-0 ocean-grid-bg opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-36 -left-28 w-[480px] h-[480px] rounded-full blur-3xl opacity-45 dark:opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #CAF0F8 0%, #90E0EF 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 -right-28 w-[500px] h-[500px] rounded-full blur-3xl opacity-25 dark:opacity-18 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #00B4D8 0%, #0077B6 42%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT 7 COLUMNS — 4-Beat Psychological Clarity Stack */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Beat 1: Single Calm Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-ocean-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B4D8] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0077B6] dark:bg-[#00B4D8]" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                Available for work · Dhaka &amp; Remote
              </span>
            </div>

            {/* Beat 2: Clear Human Headline + Silk Kinetic Specialty */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4.1rem] font-extrabold tracking-tight leading-[1.05] text-[var(--text-primary)]">
                {name}
              </h1>

              <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[var(--text-primary)] leading-snug">
                <span className="text-[var(--text-secondary)] font-medium">
                  I build effortless{" "}
                </span>
                <HeroRoleCycler />
              </p>

              <p className="text-sm sm:text-base lg:text-[1.0625rem] text-[var(--text-secondary)] max-w-xl leading-relaxed">
                AI Engineer &amp; Full-Stack Developer turning ideas into fast, reliable web platforms, mobile apps, and smart workflows with Next.js, Node.js, PostgreSQL, and Python.
              </p>
            </div>

            {/* Beat 3: Clear 2-Button Decision Row + 3 Direct Connect Actions */}
            <HeroActionRow />

            {/* Beat 4: Clean Lightweight Proof Ribbon (Zero Clunky Boxes) */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2.5 max-w-xl">
              {TRUST_FACTS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]"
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

          {/* RIGHT 5 COLUMNS — Sculptural Human Portrait & On-Demand 8s Reel Stage */}
          <div className="lg:col-span-5">
            <HeroMediaStage />
          </div>
        </div>

        {/* Minimal Desktop Scroll Cue into Chapter 01 · About */}
        <div className="hidden lg:flex justify-center pt-8">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors focus-ring"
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
