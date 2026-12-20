"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, CodeBracketIcon, RocketLaunchIcon, Squares2X2Icon } from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import CopyEmailLink from "./CopyEmailLink";

interface HeroProps {
  name: string;
  title?: string;
}

const ROLE_PILLS = [
  "Full-Stack Dev",
  "AI Agents",
  "Data Analytics",
  "Digital Growth",
] as const;

const TECH_TAGS = ["Next.js", "React", "Node.js", "Python", "PostgreSQL", "Flutter"] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const Hero = ({ name }: HeroProps) => {
  const prefersReduced = useReducedMotion();
  const parts = name.trim().split(" ");
  const lastName = parts.length > 1 ? parts.pop() : "";
  const firstNames = parts.join(" ");

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 border-b border-[var(--border)] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: DevPort-style Greeting & 4-Pillar Clarity Stack */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] text-xs font-mono text-[var(--text-secondary)] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
              <span>Available for freelance &amp; full-time roles</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                Hey there! I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight leading-[1.05] text-[var(--text-primary)]">
                {firstNames}{" "}
                {lastName && (
                  <span className="font-serif italic font-normal text-[2.75rem] sm:text-[3.5rem] lg:text-[4.15rem] text-[var(--accent-primary)]">
                    {lastName}
                  </span>
                )}
              </h1>

              <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-xl">
                I build full-stack web apps, automate with AI agents, analyze data &amp; grow digital products.
              </p>
            </div>

            {/* 4 Pillars Upfront */}
            <div className="flex flex-wrap items-center gap-2">
              {ROLE_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center px-3 py-1.5 rounded-full bg-[var(--bg-tint)] border border-[var(--border)] text-xs font-semibold text-[var(--accent-primary)]"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Tech Stack Pill Strip */}
            <div className="flex flex-wrap items-center gap-1.5">
              {TECH_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="btn-primary rounded-full text-sm sm:text-[15px] px-6 py-3"
              >
                <span>View My Work</span>
                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-ghost rounded-full text-sm sm:text-[15px] px-6 py-3"
              >
                Let&apos;s Talk
              </a>
            </div>

            {/* Social Row */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm text-[var(--text-secondary)]">
              <a
                href="https://github.com/zahidhasantonmoy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors focus-ring rounded-md"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/zahidhasantonmoy/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors focus-ring rounded-md"
              >
                <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://x.com/zahidhasan_bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors focus-ring rounded-md"
              >
                <FaTwitter className="w-4 h-4" aria-hidden="true" />
                <span>X</span>
              </a>
              <CopyEmailLink />
            </div>
          </motion.div>

          {/* RIGHT: Portrait + Floating DevPort Glassmorphic Code & Stat Cards */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[380px]">
              {/* Main Portrait Card */}
              <div className="relative aspect-[4/4.4] rounded-3xl overflow-hidden bg-[var(--bg-surface-soft)] border border-[var(--border-strong)] shadow-xl">
                <img
                  src="/images/optimized/portrait-suit.webp"
                  alt="Zahid Hasan Tonmoy portrait"
                  width={640}
                  height={704}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Stat Badge: Top Right (Desktop/Tablet) */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute -top-4 -right-4 px-3.5 py-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-lg"
              >
                <div className="w-8 h-8 rounded-xl bg-[var(--bg-tint)] text-[var(--accent-primary)] flex items-center justify-center">
                  <RocketLaunchIcon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-sm font-extrabold text-[var(--text-primary)]">
                    9+ Builds
                  </p>
                  <p className="text-[10px] font-mono text-[var(--text-muted)]">Shipped Live</p>
                </div>
              </motion.div>

              {/* Floating Stat Badge: Mid Left (Desktop/Tablet) */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute top-14 -left-7 px-3.5 py-2.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-lg"
              >
                <div className="w-8 h-8 rounded-xl bg-[var(--bg-tint)] text-[var(--accent-primary)] flex items-center justify-center">
                  <Squares2X2Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-sm font-extrabold text-[var(--text-primary)]">
                    4 Domains
                  </p>
                  <p className="text-[10px] font-mono text-[var(--text-muted)]">Tech + Growth</p>
                </div>
              </motion.div>

              {/* Floating Code Snippet Card: Bottom Left (Desktop/Tablet) */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute -bottom-6 -left-6 right-8 p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-xl"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <CodeBracketIcon className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </div>
                <pre className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)] overflow-hidden">
                  <code>
                    <span className="text-[var(--accent-primary)] font-semibold">const</span> zahid = {"{"}
                    {"\n"}  stack: [<span className="text-[var(--text-primary)]">&apos;MERN&apos;</span>, <span className="text-[var(--text-primary)]">&apos;AI&apos;</span>, <span className="text-[var(--text-primary)]">&apos;Data&apos;</span>],
                    {"\n"}  focus: <span className="text-[var(--text-primary)]">&apos;Growth&apos;</span>, open: <span className="text-[var(--success)]">true</span>
                    {"\n"}{"}"};
                  </code>
                </pre>
              </motion.div>

              {/* Mobile Clean Stacked Cards (Zero Overlap on 375px) */}
              <div className="sm:hidden mt-4 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)]">
                    <RocketLaunchIcon className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                    <div className="leading-tight">
                      <p className="font-display text-xs font-extrabold text-[var(--text-primary)]">9+ Builds</p>
                      <p className="text-[10px] font-mono text-[var(--text-muted)]">Shipped</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)]">
                    <Squares2X2Icon className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                    <div className="leading-tight">
                      <p className="font-display text-xs font-extrabold text-[var(--text-primary)]">4 Domains</p>
                      <p className="text-[10px] font-mono text-[var(--text-muted)]">Tech + Growth</p>
                    </div>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)] overflow-hidden">
                  <pre className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)] whitespace-pre-wrap break-words">
                    <code>
                      <span className="text-[var(--accent-primary)] font-semibold">const</span> zahid = {"{"}
                      {"\n"}  stack: [<span className="text-[var(--text-primary)]">&apos;MERN&apos;</span>, <span className="text-[var(--text-primary)]">&apos;AI&apos;</span>, <span className="text-[var(--text-primary)]">&apos;Data&apos;</span>],
                      {"\n"}  focus: <span className="text-[var(--text-primary)]">&apos;Growth&apos;</span>, open: <span className="text-[var(--success)]">true</span>
                      {"\n"}{"}"};
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
