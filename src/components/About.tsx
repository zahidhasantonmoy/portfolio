"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface AboutProps {
  aboutMe: string;
}

const disciplines = [
  {
    index: '01',
    title: 'Full-Stack Web Systems',
    detail: 'MERN, Next.js, TypeScript, REST APIs, PostgreSQL & production deployment.',
  },
  {
    index: '02',
    title: 'AI Agents & Applied ML',
    detail: 'LLM tool-use workflows, autonomous agents, Python & predictive regression models.',
  },
  {
    index: '03',
    title: 'Data Analysis',
    detail: 'Structured exploration, visualization & quantitative insights with Pandas and SQL.',
  },
  {
    index: '04',
    title: 'SEO & Digital Growth',
    detail: 'Technical SEO, structured data, Core Web Vitals & measurable growth strategies.',
  },
];

const identitySpecs = [
  { label: 'Based In', value: 'Dhaka, Bangladesh (GMT+6)' },
  { label: 'Education', value: 'B.Sc in CSE — BUBT (Ongoing)' },
  { label: 'Languages', value: 'English & Bengali (Native)' },
  { label: 'Work Mode', value: 'Remote Worldwide · Freelance & Full-Time' },
];

const About = ({ aboutMe }: AboutProps) => {
  const bioLines = aboutMe.split('\n').filter((line) => line.trim().length > 0);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Cols — Editorial Manifesto & Disciplines */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="section-eyebrow">03 / About</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12]">
              Bridging engineering rigor with real-world product clarity.
            </h2>

            {/* Clean numbered discipline rows — no repetitive card wrappers */}
            <div className="pt-4 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {disciplines.map((d) => (
                <div key={d.index} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs text-[var(--accent-primary)] font-semibold pt-0.5">
                    {d.index}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-0.5">
                      {d.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {d.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 7 Cols — Narrative + Identity Spec Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8 lg:pt-8"
          >
            <div className="space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-[1.8]">
              {bioLines.map((line, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[var(--text-primary)] font-medium' : ''}>
                  {line}
                </p>
              ))}
            </div>

            {/* Clean Typographic Fact Ledger */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-8 border-t border-[var(--border)]">
              {identitySpecs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--text-primary)]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
