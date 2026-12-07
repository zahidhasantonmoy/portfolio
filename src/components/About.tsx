import React from "react";
import {
  CpuChipIcon,
  CodeBracketSquareIcon,
  RocketLaunchIcon,
  AcademicCapIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import AboutVideoCard from "./AboutVideoCard";

interface AboutProps {
  aboutMe: string;
}

const pillars = [
  {
    title: "Full-Stack Architecture",
    desc: "Clean Next.js, React, Node.js, and PostgreSQL/Supabase platforms engineered for speed and concurrency.",
    icon: CodeBracketSquareIcon,
  },
  {
    title: "Applied AI & Data",
    desc: "Machine learning models, data pipelines, and practical LLM agent integrations grounded in real datasets.",
    icon: CpuChipIcon,
  },
  {
    title: "Product Execution",
    desc: "Mobile apps, PWA security suites, SEO/GEO visibility, and end-to-end deployment on edge infrastructure.",
    icon: RocketLaunchIcon,
  },
];

const About = ({ aboutMe }: AboutProps) => {
  const paragraphs = aboutMe
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[var(--bg-surface-soft)] border-y border-[var(--border)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="ocean-pill mb-3">01 · About Me</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Engineering with clarity, curiosity &amp; measurable craft.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Narrative + Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="ocean-card rounded-3xl p-6 sm:p-8 space-y-4">
              {paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? "text-base sm:text-lg font-medium text-[var(--text-primary)]"
                      : "text-sm sm:text-base text-[var(--text-secondary)]"
                  }`}
                >
                  {para}
                </p>
              ))}

              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-semibold text-[var(--text-primary)]">
                  <AcademicCapIcon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  B.Sc in CSE · BUBT
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-semibold text-[var(--text-primary)]">
                  <MapPinIcon className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  Mirpur, Dhaka, Bangladesh
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="ocean-card rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#CAF0F8] dark:bg-[#0077B6]/30 text-[#03045E] dark:text-[#90E0EF] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Visual Portraits & Click-to-Play Video Island */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="ocean-card rounded-3xl overflow-hidden aspect-[4/5] relative group">
                <img
                  src="/images/optimized/portrait-cafe.webp"
                  alt="Zahid Hasan Tonmoy working at a cafe"
                  width={560}
                  height={700}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#03045E]/85 to-transparent">
                  <span className="font-mono text-[11px] text-[#CAF0F8]">
                    Deep Work · Dhaka
                  </span>
                </div>
              </div>
              <div className="ocean-card rounded-3xl overflow-hidden aspect-[4/5] relative group">
                <img
                  src="/images/optimized/portrait-street.webp"
                  alt="Zahid Hasan Tonmoy outdoors in Dhaka"
                  width={560}
                  height={700}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#03045E]/85 to-transparent">
                  <span className="font-mono text-[11px] text-[#CAF0F8]">
                    Builder Mindset
                  </span>
                </div>
              </div>
            </div>

            <AboutVideoCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
