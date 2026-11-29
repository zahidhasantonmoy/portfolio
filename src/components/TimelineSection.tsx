"use client";

import React from 'react';
import { motion } from 'framer-motion';

const timelineEvents = [
  {
    date: 'Ongoing',
    title: 'B.Sc in Computer Science & Engineering',
    institution: 'Bangladesh University of Business and Technology (BUBT)',
    description:
      'Undergraduate studies focused on AI, Machine Learning, and Software Engineering — actively building and shipping real-world projects.',
    type: 'Education',
    active: true,
  },
  {
    date: '2025',
    title: 'Digital Marketing — Top Performer',
    institution: 'BUBT - TAFE',
    description:
      'Recognized as Top Performer in the comprehensive Digital Marketing professional certification program.',
    type: 'Certification',
  },
  {
    date: '2024',
    title: '2nd Position in Project Showcase',
    institution: 'Brainstorming Week · BUBT CSE Dept',
    description:
      'Awarded 2nd place for technical innovation and real-world problem solving in software engineering.',
    type: 'Award',
  },
  {
    date: '2019',
    title: 'Higher Secondary Certificate (HSC) — GPA 5.00',
    institution: 'Dhaka Udyan Government College',
    description:
      'Graduated in Science with a perfect GPA 5.00, establishing strong foundations in mathematics and physics.',
    type: 'Education',
  },
  {
    date: '2019',
    title: 'Best Talent of the Year',
    institution: 'Creative Talent Search · Govt. of Bangladesh',
    description:
      'Honored nationally for creativity, science acumen, and analytical problem-solving.',
    type: 'Award',
  },
  {
    date: '2017',
    title: 'Secondary School Certificate (SSC) — GPA 4.78',
    institution: 'Moharkaya High School',
    description:
      'Completed secondary education where my interest in software, programming, and systems first took root.',
    type: 'Education',
  },
];

const TimelineSection = () => {
  return (
    <section
      id="timeline"
      className="py-20 sm:py-28 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <span className="section-eyebrow">06 / Timeline</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              Education &amp; milestones
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Academic foundations and key moments shaping my path as a full-stack &amp; AI developer.
            </p>
          </div>

          {/* Right Chronological Rail */}
          <div className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={`${event.title}-${index}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                viewport={{ once: true }}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="sm:col-span-3 flex items-center gap-2 font-mono text-xs pt-1">
                  {event.active && (
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] flex-shrink-0" />
                  )}
                  <span className={event.active ? 'text-[var(--accent-primary)] font-semibold' : 'text-[var(--text-muted)]'}>
                    {event.date}
                  </span>
                </div>

                <div className="sm:col-span-9 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {event.title}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {event.type}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--accent-secondary)]">
                    {event.institution}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
