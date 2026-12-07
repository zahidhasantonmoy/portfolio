import React from "react";
import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "@heroicons/react/24/outline";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaMedium,
  FaDev,
  FaCoffee,
} from "react-icons/fa";
import HeroBackgroundVideo from "./HeroBackgroundVideo";
import HeroMediaStage from "./HeroMediaStage";
import ResumeTriggerButton from "./ResumeTriggerButton";

interface HeroProps {
  name: string;
  title: string;
}

const socials = [
  { href: "https://github.com/zahidhasantonmoy", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/zahidhasantonmoy/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://x.com/zahidhasan_bd", label: "X / Twitter", icon: FaTwitter },
  { href: "https://medium.com/@zahidhasantonmoy", label: "Medium", icon: FaMedium },
  { href: "https://dev.to/zahidhasantonmoy", label: "Dev.to", icon: FaDev },
  { href: "https://buymeacoffee.com/zahidhasantonmoy", label: "Buy Me a Coffee", icon: FaCoffee },
];

const Hero = ({ name }: HeroProps) => {
  return (
    <section
      id="home"
      className="relative bg-[#030712] text-slate-50 pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Seamless 8-Second Looping Ambient Video + Obsidian/Cyan Blend */}
      <HeroBackgroundVideo />

      {/* Subtle Technical Grid Texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(34, 211, 238, 0.22) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Left 7 Columns — Server-Rendered Positioning & Responsive CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Live Availability Cyan Glass Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full cinema-glass-soft">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22d3ee] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22d3ee]" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-cyan-100">
                Available for Freelance &amp; Full-Time Roles
              </span>
            </div>

            {/* Clear Developer Positioning + H1 */}
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#22d3ee] font-semibold">
                AI Engineer &amp; Full-Stack Developer
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.35rem] font-extrabold tracking-tight leading-[1.05] text-white">
                <span className="bg-gradient-to-r from-white via-cyan-100 to-[#22d3ee] bg-clip-text text-transparent">
                  {name}
                </span>
              </h1>
              <p className="font-display text-lg sm:text-2xl font-medium text-slate-200 max-w-2xl leading-snug">
                AI Engineer &amp; Full-Stack Developer building resilient web platforms, applied ML systems, and autonomous LLM workflows.
              </p>
            </div>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed">
              Based in Dhaka, Bangladesh—architecting production apps across Next.js, MERN, PostgreSQL, Supabase, and Python. Nine shipped builds spanning web, mobile, cybersecurity, IoT, and machine learning.
            </p>

            {/* Responsive CTA Stack: Full-width stacked on 375px, crisp inline row on sm+ */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#projects"
                className="cinema-cta-primary text-sm sm:text-base w-full sm:w-auto focus-ring"
              >
                <span>Explore Projects</span>
                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
              </a>

              <ResumeTriggerButton
                label="Request Resume"
                className="cinema-cta-glass text-sm sm:text-base w-full sm:w-auto focus-ring cursor-pointer"
              />

              <Link
                href="/blog"
                className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold text-[#22d3ee] hover:text-white hover:bg-white/[0.06] transition-colors focus-ring"
              >
                <SparklesIcon className="w-4 h-4" aria-hidden="true" />
                <span>Read Tech Blog</span>
              </Link>
            </div>

            {/* Instant-Read Glassmorphism Proof Strip (never delayed) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2 max-w-xl">
              <div className="rounded-2xl cinema-glass-soft p-3.5 sm:p-4">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  9+
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium mt-0.5">
                  Shipped Builds
                </p>
              </div>
              <div className="rounded-2xl cinema-glass-soft p-3.5 sm:p-4">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[#22d3ee]">
                  BSc CSE
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium mt-0.5">
                  BUBT · Dhaka
                </p>
              </div>
              <div className="rounded-2xl cinema-glass-soft p-3.5 sm:p-4">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  EN / বাং
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium mt-0.5">
                  Bilingual Craft
                </p>
              </div>
            </div>

            {/* Accessible Social Links (44x44 touch targets) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-11 h-11 rounded-xl cinema-glass-soft text-slate-300 hover:text-[#030712] hover:bg-[#22d3ee] hover:border-[#22d3ee] inline-flex items-center justify-center transition-all duration-200 focus-ring"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right 5 Columns — Cyan Glassmorphism Video & Portrait Stage */}
          <div className="lg:col-span-5">
            <HeroMediaStage />
          </div>
        </div>
      </div>

      {/* Subtle Bottom Cyan Horizon Hairline */}
      <div
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#22d3ee]/45 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
};

export default Hero;
