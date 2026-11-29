"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface Achievement {
  title: string;
  category: string;
  location: string;
  certificateStatus: string;
  date?: string;
  position?: string;
}

const achievements: Achievement[] = [
  {
    title: 'Intro to Machine Learning',
    category: 'Data Science',
    location: 'Kaggle',
    certificateStatus: 'Verified',
    date: 'Nov 2025',
    position: 'Completed',
  },
  {
    title: 'Digital Marketing (TAFE)',
    category: 'Professional Training',
    location: 'BUBT - TAFE',
    certificateStatus: 'Verified',
    date: 'Oct 2025',
    position: 'Top Performer',
  },
  {
    title: 'Cyber Hygiene Training',
    category: 'Cybersecurity',
    location: 'Google.org & Asia Foundation',
    certificateStatus: 'Verified',
    date: 'Aug 2025',
    position: 'Certified',
  },
  {
    title: 'Python Course',
    category: 'Programming',
    location: 'GeeksforGeeks',
    certificateStatus: 'Verified',
    date: '2025',
    position: 'Certified',
  },
  {
    title: 'Project Showcase (SE Mode)',
    category: 'University Competition',
    location: 'BUBT (CSE Dept)',
    certificateStatus: 'Verified',
    date: 'Nov 2024',
    position: '2nd Place',
  },
  {
    title: 'Software Development Competition',
    category: 'University Competition',
    location: 'BUBT (SkillXchange)',
    certificateStatus: 'Verified',
    date: 'Nov 2024',
    position: 'Participant',
  },
  {
    title: 'Creative Talent Search',
    category: 'Science',
    location: 'Govt. of Bangladesh',
    certificateStatus: 'Verified',
    date: 'Mar 2019',
    position: "Year's Best Talent",
  },
  {
    title: 'Folk Song Competition',
    category: 'Cultural',
    location: 'Dhaka Udyan Govt. College',
    certificateStatus: 'Verified',
    date: '2019',
    position: '3rd Place',
  },
  {
    title: 'Hamd/Nat Competition',
    category: 'Cultural',
    location: 'Dhaka Udyan Govt. College',
    certificateStatus: 'Verified',
    date: '2019',
    position: '3rd Place',
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="section-eyebrow mb-3">05 / Recognition</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Verified credentials &amp; honors
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm">
            Certifications, competitive showcases, and national recognition across engineering and science.
          </p>
        </div>

        {/* Editorial Recognition Ledger — Replaces 9 repetitive trophy cards */}
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {achievements.map((item, idx) => (
            <motion.div
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.2) }}
              viewport={{ once: true }}
              className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline hover:bg-[var(--bg-base)]/50 transition-colors px-2 -mx-2 rounded-lg"
            >
              <span className="md:col-span-2 font-mono text-xs text-[var(--text-muted)]">
                {item.date}
              </span>
              <h3 className="md:col-span-4 font-display text-base font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <span className="md:col-span-3 text-sm text-[var(--text-secondary)]">
                {item.location}
              </span>
              <span className="md:col-span-1 text-xs font-mono text-[var(--text-muted)] hidden md:inline">
                {item.category}
              </span>
              <div className="md:col-span-2 md:text-right pt-1 md:pt-0">
                {item.position && (
                  <span className="inline-block font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    {item.position}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
