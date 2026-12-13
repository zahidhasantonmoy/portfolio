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
    num: "01",
    title: "AI Agents & Applied ML",
    desc: "Machine learning models, data pipelines, and practical LLM agent integrations grounded in real datasets.",
    icon: CpuChipIcon,
  },
  {
    num: "02",
    title: "Full-Stack Architecture",
    desc: "Clean Next.js, React, Node.js, and PostgreSQL/Supabase platforms engineered for speed and concurrency.",
    icon: CodeBracketSquareIcon,
  },
  {
    num: "03",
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
        {/* Editorial Chapter Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
              01 · About Me
            </span>
            <span className="h-[1px] w-10 bg-[var(--border-strong)]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] text-[var(--text-primary)]">
            Engineering with clarity, curiosity &amp;{" "}
            <span className="font-serif italic font-normal text-[2.2rem] sm:text-[2.75rem] lg:text-[3.1rem] text-[var(--accent-primary)]">
              measurable craft.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Editorial Narrative + 3 Capability Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm p-6 sm:p-8 space-y-4">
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

              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                  <AcademicCapIcon
                    className="w-4 h-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>B.Sc in CSE · BUBT</span>
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                  <MapPinIcon
                    className="w-4 h-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>Mirpur, Dhaka, Bangladesh</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-md p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {pillar.num}
                      </span>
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

          {/* Right 5 Cols: Matte-Framed Portraits & 8s Intro Video Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl p-1.5 bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm group">
                <div className="rounded-[1.25rem] overflow-hidden aspect-[4/5] relative bg-[#111827]">
                  <img
                    src="/images/optimized/portrait-cafe.webp"
                    alt="Zahid Hasan Tonmoy working at a cafe"
                    width={560}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0C0E14]/85 to-transparent">
                    <span className="font-mono text-[11px] text-[#FAF9F6]">
                      Deep Work · Dhaka
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl p-1.5 bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm group">
                <div className="rounded-[1.25rem] overflow-hidden aspect-[4/5] relative bg-[#111827]">
                  <img
                    src="/images/optimized/portrait-street.webp"
                    alt="Zahid Hasan Tonmoy outdoors in Dhaka"
                    width={560}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0C0E14]/85 to-transparent">
                    <span className="font-mono text-[11px] text-[#FAF9F6]">
                      Builder Mindset
                    </span>
                  </div>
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
