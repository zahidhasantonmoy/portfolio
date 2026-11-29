"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaMedium, FaDev, FaCoffee } from 'react-icons/fa';
import { FiArrowDownRight, FiArrowUpRight } from 'react-icons/fi';

interface HeroProps {
  name: string;
  title: string;
}

const socialRail = [
  { href: 'https://github.com/zahidhasantonmoy', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/zahidhasantonmoy/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://x.com/zahidhasan_bd', label: 'X', icon: FaTwitter },
  { href: 'https://dev.to/zahidhasantonmoy', label: 'DEV', icon: FaDev },
  { href: 'https://medium.com/@zahidhasantonmoy', label: 'Medium', icon: FaMedium },
  { href: 'https://buymeacoffee.com/zahidhasantonmoy', label: 'Coffee', icon: FaCoffee },
];

const Hero = ({ name }: HeroProps) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Architectural dot matrix & restrained studio spotlight */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_65%_30%,#000_25%,transparent_100%)]" />
        <div
          className="absolute -top-32 right-[8%] w-[520px] h-[420px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, var(--accent-primary), transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-[5%] w-[380px] h-[300px] rounded-full blur-[130px] opacity-12"
          style={{ background: 'radial-gradient(circle, var(--accent-secondary), transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT 7 COLS — Editorial Focal Hierarchy */}
          <div className="lg:col-span-7 space-y-7">
            {/* Live Signal Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 text-xs font-mono tracking-wide text-[var(--text-secondary)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
              </span>
              <span className="text-[var(--accent-primary)] font-semibold uppercase">Available for Work</span>
              <span className="text-[var(--text-muted)]">&middot;</span>
              <span>Dhaka, BD / Remote</span>
            </motion.div>

            {/* Monumental Left-Aligned Display Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="space-y-4"
            >
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {name} &mdash; Software Engineer
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-bold tracking-[-0.035em] leading-[1.05] text-[var(--text-primary)]">
                Engineering full-stack products &amp;{' '}
                <span className="gradient-text">intelligent AI systems.</span>
              </h1>
            </motion.div>

            {/* Crisp, High-Signal Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
            >
              MERN Full Stack Developer, AI Agent Developer, and Data Analyst. I architect scalable web platforms with React, Next.js, Node.js, and Python — turning complex ideas into fast, reliable software.
            </motion.p>

            {/* Clear Two-Step Action Hierarchy (Von Restorff Principle) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a href="#projects" className="btn-primary px-6 py-3.5">
                <span>Explore Selected Work</span>
                <FiArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link href="/blog" className="btn-ghost px-5 py-3.5">
                <span>Read Engineering Blog</span>
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#contact"
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--accent-primary)] px-2 py-2 transition-colors"
              >
                Hire / Contact
              </a>
            </motion.div>

            {/* Minimal Typographic Social Rail */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {socialRail.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT 5 COLS — Architectural Portrait Frame & Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              {/* Top index header */}
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] mb-2.5 px-0.5">
                <span>00 / IDENTITY</span>
                <span>23.81° N, 90.41° E</span>
              </div>

              {/* Editorial Portrait Frame (NOT a circle!) */}
              <div className="relative aspect-[4/4.6] w-full rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-card">
                <Image
                  src="/images/profile.jpg"
                  alt="Zahid Hasan Tonmoy — MERN Full Stack & AI Agent Developer"
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  priority
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="font-display text-base font-bold leading-tight">{name}</p>
                    <p className="text-xs text-white/75 font-mono mt-0.5">B.Sc CSE &middot; BUBT</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-white/15 backdrop-blur-md border border-white/20">
                    MERN + AI
                  </span>
                </div>
              </div>

              {/* Hairline Telemetry Strip (Zero extra cards) */}
              <div className="grid grid-cols-3 border-b border-[var(--border)] py-4 mt-3">
                <div className="pr-3">
                  <p className="font-display text-xl font-bold text-[var(--text-primary)]">9+</p>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">Shipped Builds</p>
                </div>
                <div className="px-3 border-x border-[var(--border)]">
                  <p className="font-display text-xl font-bold text-[var(--text-primary)]">Full-Stack</p>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">Web &middot; Mobile &middot; AI</p>
                </div>
                <div className="pl-3">
                  <p className="font-display text-xl font-bold text-[var(--text-primary)]">EN / বাংলা</p>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">Tech Writer</p>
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
