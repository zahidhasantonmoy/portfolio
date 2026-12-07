import React from "react";
import Link from "next/link";
import {
  CpuChipIcon,
  CodeBracketSquareIcon,
  RocketLaunchIcon,
  AcademicCapIcon,
  MapPinIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import AboutVideoCard from "./AboutVideoCard";

interface AboutProps {
  aboutMe: string;
}

const pillars = [
  {
    title: "AI Agents & Applied ML",
    desc: "Autonomous LLM workflows, predictive regression models, and practical data pipelines grounded in real datasets.",
    icon: CpuChipIcon,
    tag: "01 · AI",
  },
  {
    title: "Full-Stack Architecture",
    desc: "Fast Next.js, React, Node.js, and PostgreSQL/Supabase platforms engineered for concurrency and clean UX.",
    icon: CodeBracketSquareIcon,
    tag: "02 · WEB",
  },
  {
    title: "Production Velocity",
    desc: "Mobile apps, AES-GCM security suites, technical SEO/GEO, and edge deployment built end-to-end.",
    icon: RocketLaunchIcon,
    tag: "03 · SHIP",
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
      className="py-16 sm:py-24 bg-[#030712] text-slate-100 border-b border-[#22d3ee]/20 relative overflow-hidden"
    >
      {/* Subtle Ambient Cyan Glow */}
      <div
        className="absolute top-0 right-1/4 w-[460px] h-[340px] rounded-full blur-[120px] opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-[420px] h-[360px] rounded-full blur-[120px] opacity-12 pointer-events-none"
        style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full cinema-glass-soft font-mono text-xs uppercase tracking-[0.16em] text-[#22d3ee] font-semibold mb-3">
              01 · About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-tight">
              AI engineering precision meets{" "}
              <span className="text-[#22d3ee]">full-stack execution.</span>
            </h2>
          </div>

          <Link
            href="/services"
            className="cinema-cta-glass text-sm self-start md:self-auto focus-ring"
          >
            <span>Explore Services</span>
            <ArrowRightIcon className="w-4 h-4 text-[#22d3ee]" aria-hidden="true" />
          </Link>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Narrative Dossier + 3 Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="cinema-glass rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#22d3ee]/15">
                <span className="font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
                  Engineer Dossier
                </span>
                <span className="font-mono text-xs text-slate-400">
                  AI Engineer &amp; Full-Stack Developer
                </span>
              </div>

              {paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? "text-base sm:text-lg font-medium text-white"
                      : "text-sm sm:text-base text-slate-300"
                  }`}
                >
                  {para}
                </p>
              ))}

              <div className="pt-4 border-t border-[#22d3ee]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-[#22d3ee]/20 text-xs font-semibold text-cyan-100">
                    <AcademicCapIcon className="w-4 h-4 text-[#22d3ee]" aria-hidden="true" />
                    B.Sc in CSE · BUBT
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-[#22d3ee]/20 text-xs font-semibold text-cyan-100">
                    <MapPinIcon className="w-4 h-4 text-[#22d3ee]" aria-hidden="true" />
                    Mirpur, Dhaka, Bangladesh
                  </span>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#22d3ee] hover:text-white transition-colors min-h-[36px]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 3 Engineering Pillar Glass Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="cinema-glass-soft rounded-2xl p-5 flex flex-col justify-between hover:border-[#22d3ee]/45 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#22d3ee]/15 border border-[#22d3ee]/30 text-[#22d3ee] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[10px] tracking-wider text-slate-400">
                        {pillar.tag}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Seamless 8s Intro Video + Dual Portrait Bento */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <AboutVideoCard />

            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="cinema-glass rounded-3xl p-1.5 overflow-hidden group">
                <div className="relative aspect-[4/5] rounded-[1.2rem] overflow-hidden bg-[#030712]">
                  <img
                    src="/images/optimized/portrait-cafe.webp"
                    alt="Zahid Hasan Tonmoy working at a cafe in Dhaka"
                    width={560}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#030712]/90 via-[#030712]/40 to-transparent">
                    <span className="font-mono text-[11px] text-cyan-200">
                      Deep Work · Dhaka
                    </span>
                  </div>
                </div>
              </div>

              <div className="cinema-glass rounded-3xl p-1.5 overflow-hidden group">
                <div className="relative aspect-[4/5] rounded-[1.2rem] overflow-hidden bg-[#030712]">
                  <img
                    src="/images/optimized/portrait-street.webp"
                    alt="Zahid Hasan Tonmoy outdoors in Dhaka"
                    width={560}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#030712]/90 via-[#030712]/40 to-transparent">
                    <span className="font-mono text-[11px] text-cyan-200">
                      Builder Mindset
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
