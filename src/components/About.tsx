"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiCode,
  FiCpu,
  FiBarChart2,
  FiTrendingUp,
} from 'react-icons/fi';

interface AboutProps {
  aboutMe: string;
}

const DISCIPLINES = [
  {
    id: 'fullstack',
    index: '01',
    icon: FiCode,
    title: 'MERN & Next.js Full-Stack',
    summary:
      'Production web platforms built end-to-end with React, Next.js, TypeScript, Node.js, MongoDB & PostgreSQL.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'ai',
    index: '02',
    icon: FiCpu,
    title: 'Autonomous AI Agents',
    summary:
      'Tool-augmented LLM agents, intelligent workflow automation, and practical GenAI features integrated into live apps.',
    tags: ['AI Agents', 'LLMs', 'Python', 'APIs'],
  },
  {
    id: 'ml',
    index: '03',
    icon: FiBarChart2,
    title: 'Data Analysis & ML',
    summary:
      'Predictive regression models, exploratory data pipelines, and clear quantitative insights from complex datasets.',
    tags: ['Scikit-learn', 'Pandas', 'TensorFlow', 'SQL'],
  },
  {
    id: 'growth',
    index: '04',
    icon: FiTrendingUp,
    title: 'Technical SEO & Growth',
    summary:
      'Core Web Vitals optimization, JSON-LD structured data, GEO search visibility, and measurable digital strategy.',
    tags: ['SEO / GEO', 'Analytics', 'Core Web Vitals'],
  },
] as const;

const About = ({ aboutMe: _aboutMe }: AboutProps) => {
  const [activeId, setActiveId] = useState<(typeof DISCIPLINES)[number]['id']>('fullstack');

  return (
    <section
      id="about"
      className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Subtle ambient glow bridging from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[520px] h-[300px] rounded-full blur-[140px] opacity-10"
        style={{ background: 'radial-gradient(circle, var(--accent-primary), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ROW 1 — Monumental Keynote Editorial Statement (Zero Wall of Text) */}
        <div className="max-w-5xl mb-14 sm:mb-18">
          <div className="flex items-center gap-3 mb-5">
            <span className="section-eyebrow">01 / About &amp; Philosophy</span>
            <span className="h-px flex-1 max-w-[120px] bg-[var(--border-strong)]" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] leading-[1.12] text-[var(--text-muted)]">
            I engineer{' '}
            <span className="text-[var(--text-primary)]">fast full-stack products</span>,{' '}
            <span className="gradient-text">autonomous AI agents</span>, and{' '}
            <span className="text-[var(--text-primary)]">data-driven systems</span> — built from Dhaka for teams worldwide.
          </h2>
        </div>

        {/* ROW 2 — Asymmetrical 3-Part Architectural Bento (5 / 4 / 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* BLOCK A (5 Cols) — Tall Executive Portrait Stage */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] min-h-[420px] sm:min-h-[480px] group shadow-card">
            <Image
              src="/images/portrait-suit.jpg"
              alt="Zahid Hasan Tonmoy — MERN Full Stack & AI Agent Engineer"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

            {/* Top subtle label */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest text-white/90 bg-black/45 backdrop-blur-md border border-white/15">
                Zahid Hasan Tonmoy
              </span>
              <span className="px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider text-emerald-300 bg-emerald-950/70 backdrop-blur-md border border-emerald-400/30">
                ● Open to Work
              </span>
            </div>

            {/* Bottom minimal caption */}
            <div className="absolute inset-x-5 bottom-5">
              <p className="font-display text-xl font-bold text-white leading-snug">
                Full-Stack Precision. Applied AI Mindset.
              </p>
              <p className="font-mono text-xs text-white/75 mt-1">
                B.Sc in CSE · BUBT &middot; Dhaka, Bangladesh
              </p>
            </div>
          </div>

          {/* BLOCK B (4 Cols) — Interactive Spotlight Discipline Accordion */}
          <div className="lg:col-span-4 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between shadow-card">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                  Core Disciplines
                </span>
                <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                  04 Areas
                </span>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {DISCIPLINES.map((item) => {
                  const Icon = item.icon;
                  const isOpen = item.id === activeId;

                  return (
                    <div key={item.id} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 text-left group focus-ring rounded-lg py-0.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center flex-shrink-0 transition-colors ${
                              isOpen
                                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border border-[var(--border)] group-hover:border-[var(--accent-primary)]'
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span
                            className={`font-display text-sm sm:text-[15px] font-bold transition-colors truncate ${
                              isOpen
                                ? 'text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[11px] flex-shrink-0 ${
                            isOpen ? 'text-[var(--accent-primary)] font-semibold' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {item.index}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pl-11 space-y-3">
                              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                                {item.summary}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {item.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-[var(--border)] flex items-center justify-between text-xs">
              <span className="text-[var(--text-muted)] font-mono">Click any row to inspect</span>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Services</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* BLOCK C (3 Cols) — Stacked Candid Portrait + High-Contrast Signal Tile */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {/* Top: Candid Builder Portrait */}
            <div className="relative rounded-3xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] flex-1 min-h-[220px] group shadow-card">
              <Image
                src="/images/portrait-street.jpg"
                alt="Zahid Hasan Tonmoy in Dhaka"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/90">
                  Dhaka · GMT+6
                </span>
                <span className="font-mono text-[10px] text-emerald-300">Remote Ready</span>
              </div>
            </div>

            {/* Bottom: Crisp Metrics + Next-Section Jump */}
            <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-card">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[var(--border)]">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    9+
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                    Shipped Apps
                  </p>
                </div>
                <div className="border-l border-[var(--border)] pl-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    2×
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                    EN / বাংলা Blog
                  </p>
                </div>
              </div>

              <a
                href="#projects"
                className="btn-primary w-full py-3 text-xs"
              >
                <span>Explore Selected Work</span>
                <FiArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
