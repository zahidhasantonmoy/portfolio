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
      className="relative pt-24 sm:pt-32 lg:pt-36 pb-14 sm:pb-24 overflow-hidden bg-[var(--bg-base)]"
    >
      {/* Subtle Coolors Ocean Bathymetry Atmosphere */}
      <div className="absolute inset-0 ocean-grid-bg opacity-70 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-45 dark:opacity-25 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #CAF0F8 0%, #90E0EF 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-32 w-[560px] h-[560px] rounded-full blur-3xl opacity-30 dark:opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #00B4D8 0%, #0077B6 40%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 7 Columns — Server-Rendered Ocean Identity & Actions */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-ocean-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B4D8] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0077B6] dark:bg-[#00B4D8]" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                Available for Freelance &amp; Full-Time Roles
              </span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--accent-primary)] font-semibold">
                AI Engineer &amp; Full-Stack Developer
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight leading-[1.06] text-[var(--text-primary)]">
                {name}
              </h1>
              <p className="font-display text-lg sm:text-2xl font-medium text-[var(--text-secondary)] max-w-2xl leading-snug">
                Engineering resilient full-stack web platforms, applied ML tools, and autonomous AI workflows.
              </p>
            </div>

            <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Based in Dhaka, Bangladesh—I build end-to-end systems with Next.js, React, Node.js, PostgreSQL, and Python. Nine shipped projects across web, mobile, cybersecurity, IoT, and machine learning.
            </p>

            {/* Responsive CTA Row */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a href="#projects" className="btn-primary text-sm sm:text-base w-full sm:w-auto">
                <span>Explore Projects</span>
                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <ResumeTriggerButton className="btn-ghost text-sm sm:text-base w-full sm:w-auto cursor-pointer" />
              <Link
                href="/blog"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2.5 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <SparklesIcon className="w-4 h-4" aria-hidden="true" />
                <span>Read Tech Blog</span>
              </Link>
            </div>

            {/* Verified Quick-Fact Strip */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-3 max-w-xl">
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-3 sm:p-4 shadow-ocean-sm">
                <p className="font-display text-lg sm:text-2xl font-extrabold text-[var(--text-primary)]">
                  9+
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  Shipped Builds
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-3 sm:p-4 shadow-ocean-sm">
                <p className="font-display text-lg sm:text-2xl font-extrabold text-[var(--accent-primary)]">
                  BSc CSE
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  BUBT · Dhaka
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-3 sm:p-4 shadow-ocean-sm">
                <p className="font-display text-lg sm:text-2xl font-extrabold text-[var(--text-primary)]">
                  EN / বাং
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  Bilingual Craft
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-white hover:bg-[#0077B6] dark:hover:bg-[#00B4D8] dark:hover:text-[#020520] hover:border-transparent inline-flex items-center justify-center transition-all duration-200 shadow-ocean-sm focus-ring"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right 5 Columns — Deferred Video / LCP Poster Client Island */}
          <div className="lg:col-span-5">
            <HeroMediaStage />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
