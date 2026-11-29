"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaMedium, FaDev } from 'react-icons/fa';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiLayers,
  FiCpu,
  FiBarChart2,
  FiCopy,
  FiCheck,
  FiBookOpen,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

interface HeroProps {
  name: string;
  title: string;
}

const FOCUS_TABS = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    icon: FiLayers,
    headline: 'Scalable MERN & Next.js web applications',
    summary:
      'End-to-end architecture from responsive React & TypeScript interfaces to secure Node.js, MongoDB & PostgreSQL backends.',
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL'],
    highlightLabel: 'Featured Build',
    highlightTitle: 'Curious Cart BD & Jerseyvault',
    highlightLink: '#projects',
  },
  {
    id: 'ai',
    label: 'AI Agents',
    icon: FiCpu,
    headline: 'Autonomous AI workflows & LLM integrations',
    summary:
      'Designing tool-augmented AI agents, intelligent automation pipelines, and practical GenAI features embedded in production apps.',
    stack: ['Python', 'AI Agents', 'LLM APIs', 'Next.js', 'REST APIs', 'Automation'],
    highlightLabel: 'Focus Area',
    highlightTitle: 'AI Engineering & Workflows',
    highlightLink: '/services',
  },
  {
    id: 'data',
    label: 'Data & ML',
    icon: FiBarChart2,
    headline: 'Predictive ML models & actionable analytics',
    summary:
      'Transforming raw datasets into accurate forecasting models, clean analytical insights, and measurable digital growth.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'TensorFlow', 'PyTorch', 'SQL'],
    highlightLabel: 'ML Highlight',
    highlightTitle: 'Gold Price Predictor (R² ≈ 0.9999)',
    highlightLink: '#projects',
  },
] as const;

const SOCIALS = [
  { href: 'https://github.com/zahidhasantonmoy', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/zahidhasantonmoy/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://x.com/zahidhasan_bd', label: 'X / Twitter', icon: FaTwitter },
  { href: 'https://dev.to/zahidhasantonmoy', label: 'DEV.to', icon: FaDev },
  { href: 'https://medium.com/@zahidhasantonmoy', label: 'Medium', icon: FaMedium },
];

const EMAIL = 'zahidhasantonmoy.dev@gmail.com';

const Hero = ({ name }: HeroProps) => {
  const [activeTabId, setActiveTabId] = useState<(typeof FOCUS_TABS)[number]['id']>('fullstack');
  const [copied, setCopied] = useState(false);

  const activeTab = FOCUS_TABS.find((t) => t.id === activeTabId) ?? FOCUS_TABS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success('Email copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy email');
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Futuristic Ambient Aurora & Precision Grid Canvas */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 22%, #000 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 22%, #000 35%, transparent 100%)',
          }}
        />
        <div
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full blur-[130px] opacity-25"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--accent-primary) 0%, var(--accent-secondary) 55%, transparent 80%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* TOP FOCAL STAGE — Monumental Centered Identity & Clear Value Prop */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-14">
          {/* Live Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 backdrop-blur-md text-xs font-mono text-[var(--text-secondary)] mb-6 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
            </span>
            <span>Available for Freelance &amp; Full-Time Roles</span>
            <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
            <span className="hidden sm:inline text-[var(--text-muted)]">Dhaka, BD · Remote</span>
          </motion.div>

          {/* Iconic Headline with Prominent Name */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.04em] leading-[1.04] text-[var(--text-primary)] mb-5"
          >
            {name}
            <span className="block mt-1.5 text-2xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] gradient-text">
              Full-Stack &amp; AI Agent Developer
            </span>
          </motion.h1>

          {/* Concise Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed mb-8"
          >
            I build high-performance MERN &amp; Next.js applications, intelligent AI agents, and data-driven software — crafted for clarity, speed, and real-world impact.
          </motion.p>

          {/* Focused Primary + Secondary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a href="#projects" className="btn-primary px-7 py-3.5 text-sm">
              <span>Explore Projects</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost px-6 py-3.5 text-sm">
              <span>Start a Project</span>
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <FiBookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Read Blog</span>
            </Link>
          </motion.div>
        </div>

        {/* SIGNATURE FUTURISTIC BENTO STAGE (3 Purpose-Built Tiles) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch"
        >
          {/* TILE 1 (4 Cols): Framed Portrait & Social Presence */}
          <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] min-h-[290px] sm:min-h-[320px] group shadow-card">
            <Image
              src="/images/profile.jpg"
              alt="Zahid Hasan Tonmoy — MERN Full Stack & AI Agent Developer"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              priority
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

            {/* Top-left subtle badge */}
            <div className="absolute top-3.5 left-3.5">
              <span className="px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider text-white/90 bg-black/45 backdrop-blur-md border border-white/15">
                B.Sc CSE &middot; BUBT
              </span>
            </div>

            {/* Bottom identity & social bar */}
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-display text-base font-bold text-white leading-tight">
                  Zahid Tonmoy
                </p>
                <p className="font-mono text-[11px] text-white/75 mt-0.5">
                  Dhaka, Bangladesh
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {SOCIALS.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/15 text-white inline-flex items-center justify-center transition-colors"
                  >
                    <Icon size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* TILE 2 (5 Cols): Interactive "What I Engineer" Switcher */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between shadow-card">
            <div>
              {/* Interactive Discipline Tabs */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)] mb-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Core Focus
                </span>
                <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border)]">
                  {FOCUS_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeTabId;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTabId(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          active
                            ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-semibold shadow-sm'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Discipline Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] leading-snug">
                    {activeTab.headline}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {activeTab.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeTab.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--bg-base)] text-[var(--text-secondary)] border border-[var(--border)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Quick Proof Link */}
            <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                  {activeTab.highlightLabel}
                </span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {activeTab.highlightTitle}
                </span>
              </div>
              <Link
                href={activeTab.highlightLink}
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap"
              >
                <span>Explore</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* TILE 3 (3 Cols): Quick Telemetry & Instant Contact */}
          <div className="lg:col-span-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between shadow-card">
            <div className="divide-y divide-[var(--border)]">
              <div className="pb-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Shipped Work
                </p>
                <p className="font-display text-3xl font-bold text-[var(--text-primary)] mt-0.5">
                  9+
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Web, Mobile, IoT &amp; ML Systems
                </p>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Writing &amp; Case Studies
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <span>Case Studies</span>
                    <FiArrowUpRight className="w-3 h-3" />
                  </Link>
                  <span className="text-[var(--border-strong)]">&middot;</span>
                  <Link
                    href="/bn/blog"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <span>বাংলা ব্লগ</span>
                    <FiArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Instant Direct Copy Email Action */}
            <div className="pt-4 border-t border-[var(--border)] space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Direct Inquiry
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)] text-xs font-mono text-[var(--text-primary)] transition-colors focus-ring"
              >
                <span className="truncate">{copied ? 'Copied to clipboard!' : 'Copy email'}</span>
                {copied ? (
                  <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)] flex-shrink-0" />
                ) : (
                  <FiCopy className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" />
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
