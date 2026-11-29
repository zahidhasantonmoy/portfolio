"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiBarChart2, FiTrendingUp } from 'react-icons/fi';

interface AboutProps {
  aboutMe: string;
}

const pillars = [
  {
    icon: FiCode,
    title: 'MERN & Next.js Engineering',
    description: 'End-to-end full-stack web apps with React, Next.js, Node.js, Express, MongoDB, PostgreSQL & TypeScript.',
  },
  {
    icon: FiCpu,
    title: 'AI Agents & Machine Learning',
    description: 'Building practical AI workflows, LLM integrations, and predictive models using Python & Scikit-learn.',
  },
  {
    icon: FiBarChart2,
    title: 'Data Analysis',
    description: 'Turning raw datasets into clear insights and measurable product decisions with Pandas, NumPy & SQL.',
  },
  {
    icon: FiTrendingUp,
    title: 'SEO & Digital Growth',
    description: 'Technical SEO, structured data, performance tuning, and data-backed digital marketing strategies.',
  },
];

const About = ({ aboutMe }: AboutProps) => {
  const bioLines = aboutMe.split('\n').filter((line) => line.trim().length > 0);

  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-eyebrow mb-4">About Me</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Engineering with <span className="gradient-text">clarity &amp; purpose</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Bridging full-stack software engineering, applied AI, and analytical thinking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Readable Narrative & Core Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-[var(--text-secondary)] text-base leading-relaxed">
              {bioLines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {pillars.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)]/50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{title}</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Clean Developer Spec Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 rounded-2xl overflow-hidden border border-[var(--border)] shadow-card"
            style={{ background: 'var(--bg-base)' }}
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-surface-elevated)]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">developer.profile.ts</span>
              <span className="w-10" />
            </div>

            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-7 overflow-x-auto text-[var(--text-secondary)]">
              <div>
                <span className="text-purple-500 dark:text-purple-400">export const</span>{' '}
                <span className="text-[var(--accent-primary)] font-semibold">developer</span> = {'{'}
              </div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">name</span>:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Zahid Hasan Tonmoy&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">role</span>:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;MERN &amp; AI Developer&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">location</span>:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Dhaka, Bangladesh&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">education</span>:{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;B.Sc in CSE, BUBT&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">coreStack</span>: [
              </div>
              <div className="pl-8 text-amber-600 dark:text-amber-300">
                &quot;React&quot;, &quot;Next.js&quot;, &quot;Node.js&quot;, &quot;TypeScript&quot;,
                <br />
                &quot;MongoDB&quot;, &quot;PostgreSQL&quot;, &quot;Python&quot;, &quot;AI Agents&quot;
              </div>
              <div className="pl-4">],</div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">languages</span>: [
                <span className="text-emerald-600 dark:text-emerald-400">&quot;English&quot;</span>,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">&quot;Bengali&quot;</span>],
              </div>
              <div className="pl-4">
                <span className="text-[var(--accent-secondary)]">openToWork</span>:{' '}
                <span className="text-[var(--success)] font-semibold">true</span>,
              </div>
              <div>{'};'}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
