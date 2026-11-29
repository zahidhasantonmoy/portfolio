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

const PORTRAITS = [
  {
    id: 'suit',
    label: 'Executive',
    src: '/images/portrait-suit.jpg',
    alt: 'Zahid Hasan Tonmoy in navy suit — Full-Stack & AI Engineer',
    caption: 'Client-ready architecture & full-stack delivery',
    tag: 'LEAD ENGINEER',
  },
  {
    id: 'street',
    label: 'Builder',
    src: '/images/portrait-street.jpg',
    alt: 'Zahid Hasan Tonmoy outdoor portrait in Dhaka',
    caption: 'Building fast web & AI products from Dhaka',
    tag: 'DHAKA · REMOTE',
  },
] as const;

const CAPABILITIES = [
  {
    index: '01',
    icon: FiCode,
    title: 'MERN & Next.js Systems',
    description:
      'Production full-stack web applications with clean architecture, authentication, real-time APIs, and responsive UI.',
    tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    index: '02',
    icon: FiCpu,
    title: 'AI Agents & Workflows',
    description:
      'Practical LLM integrations, autonomous agent pipelines, and AI-powered tooling embedded directly into real products.',
    tags: ['AI Agents', 'LLMs', 'Python', 'Automation'],
  },
  {
    index: '03',
    icon: FiBarChart2,
    title: 'Data Analysis & ML',
    description:
      'Turning messy datasets into predictive regression models, visual diagnostics, and clear business decisions.',
    tags: ['Scikit-learn', 'Pandas', 'TensorFlow', 'SQL'],
  },
  {
    index: '04',
    icon: FiTrendingUp,
    title: 'Technical SEO & Growth',
    description:
      'Core Web Vitals tuning, JSON-LD structured data, GEO discoverability, and data-backed digital strategy.',
    tags: ['SEO / GEO', 'Analytics', 'Performance'],
  },
];

const QUICK_FACTS = [
  { label: 'Education', value: 'B.Sc in CSE · BUBT' },
  { label: 'Location', value: 'Dhaka, Bangladesh' },
  { label: 'Languages', value: 'English & বাংলা' },
];

const About = ({ aboutMe }: AboutProps) => {
  const [activePortrait, setActivePortrait] = useState<'suit' | 'street'>('suit');
  const currentPhoto = PORTRAITS.find((p) => p.id === activePortrait) ?? PORTRAITS[0];
  const bioLines = aboutMe.split('\n').filter((line) => line.trim().length > 0);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 lg:py-32 relative overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--border)] mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <span className="section-eyebrow mb-3">01 / About &amp; Craft</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
              Full-stack precision meets{' '}
              <span className="gradient-text">practical AI engineering.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <span>Skip to Selected Work</span>
              <FiArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Asymmetrical 5 / 7 Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT 5 COLS — Interactive Dual-Portrait Frame + Facts Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="relative aspect-[4/4.85] w-full rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-card group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft bottom gradient for caption legibility */}
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />

              {/* Top-left subtle mono badge */}
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 rounded-md font-mono text-[10px] tracking-widest uppercase text-white/95 bg-black/45 backdrop-blur-md border border-white/15">
                  {currentPhoto.tag}
                </span>
              </div>

              {/* Bottom Caption + Executive/Builder Toggle */}
              <div className="absolute inset-x-4 bottom-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <p className="text-xs sm:text-[13px] text-white/90 font-medium max-w-[230px] leading-snug">
                  {currentPhoto.caption}
                </p>

                <div className="inline-flex self-start sm:self-auto p-0.5 rounded-lg bg-black/55 backdrop-blur-md border border-white/15">
                  {PORTRAITS.map((p) => {
                    const active = p.id === activePortrait;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActivePortrait(p.id)}
                        className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          active
                            ? 'bg-emerald-400 text-[#05231a] font-bold'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Clean Hairline Quick-Facts Strip (No extra cards!) */}
            <dl className="grid grid-cols-3 border-y border-[var(--border)] py-4">
              {QUICK_FACTS.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`${idx > 0 ? 'pl-3 sm:pl-4 border-l border-[var(--border)]' : 'pr-2'}`}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mt-1 leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* RIGHT 7 COLS — Human Narrative + 2×2 Engineering Craft Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Editorial Bio Copy */}
            <div className="space-y-4">
              {bioLines.map((line, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-lg sm:text-xl font-medium text-[var(--text-primary)] leading-relaxed'
                      : 'text-sm sm:text-base text-[var(--text-secondary)] leading-[1.75]'
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            {/* 2×2 Core Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {CAPABILITIES.map(({ index, icon: Icon, title, description, tags }) => (
                <div
                  key={index}
                  className="group p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]/50 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {index}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] mb-1.5">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed mb-4">
                      {description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-base)] text-[var(--text-muted)] border border-[var(--border)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Transition Bar */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <a
                href="#projects"
                className="btn-primary px-5 py-2.5 text-xs"
              >
                <span>See 9+ Shipped Projects</span>
                <FiArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <span>Explore Services &amp; Collaboration</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
