"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  DocumentTextIcon,
  PlayIcon,
  PauseIcon,
  SparklesIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaMedium,
  FaDev,
  FaCoffee,
} from "react-icons/fa";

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

const Hero = ({ name, title }: HeroProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const openResume = () => {
    window.dispatchEvent(new CustomEvent("open-resume-drawer"));
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden bg-[var(--bg-base)]"
    >
      {/* Subtle Ocean Bathymetry Atmosphere */}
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns — Editorial Identity & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-ocean-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B4D8] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0077B6] dark:bg-[#00B4D8]" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                Available for Freelance &amp; Full-Time Roles
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--accent-primary)] font-semibold">
                MERN Full-Stack · Data Analytics · AI Agents
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight leading-[1.06] text-[var(--text-primary)]">
                {name}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-medium text-[var(--text-secondary)] max-w-2xl leading-snug">
                {title || "Engineering resilient full-stack web platforms, applied ML tools, and autonomous AI workflows."}
              </p>
            </div>

            {/* Concise Engineering Summary */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Based in Dhaka, Bangladesh—I build end-to-end systems with Next.js, React, Node.js, PostgreSQL, and Python. Nine shipped projects across web, mobile, cybersecurity, IoT, and machine learning.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#projects" className="btn-primary text-sm sm:text-base">
                <span>Explore Projects</span>
                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={openResume}
                className="btn-ghost text-sm sm:text-base"
              >
                <DocumentTextIcon className="w-4 h-4" aria-hidden="true" />
                <span>Request Resume</span>
              </button>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <SparklesIcon className="w-4 h-4" aria-hidden="true" />
                <span>Read Tech Blog</span>
              </Link>
            </div>

            {/* Verified Quick-Fact Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-xl">
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-3.5 sm:p-4 shadow-ocean-sm">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                  9+
                </p>
                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  Shipped Builds
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-3.5 sm:p-4 shadow-ocean-sm">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[var(--accent-primary)]">
                  BSc CSE
                </p>
                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  BUBT · Dhaka
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-3.5 sm:p-4 shadow-ocean-sm">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                  EN / বাং
                </p>
                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">
                  Bilingual Craft
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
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

          {/* Right 5 Columns — Luminous Ocean Media Stage */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Frosted Ocean Frame */}
              <div className="relative rounded-[2rem] p-3 bg-gradient-to-br from-[#CAF0F8] via-[#90E0EF]/60 to-[#0077B6]/30 dark:from-[#0077B6]/40 dark:via-[#03045E] dark:to-[#00B4D8]/30 border border-[var(--border-strong)] shadow-ocean-lg">
                {/* Ambient Dhaka Night Video Canvas */}
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-[#03045E]">
                  <video
                    ref={videoRef}
                    src="/videos/hero-dhaka-night.mp4"
                    poster="/images/hero-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/90 via-[#03045E]/20 to-transparent" />

                  {/* Top Telemetry Row */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#03045E]/75 backdrop-blur-md border border-[#90E0EF]/35 text-[11px] font-mono text-[#CAF0F8]">
                      <MapPinIcon className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                      DHAKA · 23.81°N
                    </span>
                    <button
                      type="button"
                      onClick={toggleVideo}
                      aria-label={isPlaying ? "Pause ambient video" : "Play ambient video"}
                      className="w-9 h-9 rounded-full bg-[#03045E]/75 backdrop-blur-md border border-[#90E0EF]/35 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] inline-flex items-center justify-center transition-colors"
                    >
                      {isPlaying ? (
                        <PauseIcon className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <PlayIcon className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Bottom Floating Portrait Identity Card */}
                  <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-[#03045E]/82 backdrop-blur-xl border border-[#90E0EF]/30 p-3.5 flex items-center gap-3.5 text-white">
                    <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-[#00B4D8] flex-shrink-0 bg-[#07103B]">
                      <img
                        src="/images/portrait-suit.jpg"
                        alt="Zahid Hasan Tonmoy portrait"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-bold text-sm sm:text-base text-white truncate">
                        Zahid Hasan Tonmoy
                      </p>
                      <p className="text-xs text-[#90E0EF] truncate">
                        Full-Stack Architect &amp; AI Builder
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
                        <span className="font-mono text-[10px] text-[#CAF0F8]/85 uppercase tracking-wider">
                          Shipping Production Apps
                        </span>
                      </div>
                    </div>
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

export default Hero;
