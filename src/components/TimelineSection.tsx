"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaLightbulb } from 'react-icons/fa';

const timelineEvents = [
  {
    date: 'Ongoing',
    title: 'BSc in Computer Science and Engineering',
    institution: 'Bangladesh University of Business and Technology (BUBT)',
    description: 'Pursuing my undergraduate degree with a focus on AI, Machine Learning, and Software Development. Actively involved in project creation.',
    icon: FaGraduationCap,
    type: 'Education',
  },
  {
    date: '2025',
    title: 'Digital Marketing — Top Performer',
    institution: 'BUBT - TAFE',
    description: 'Recognized as Top Performer in the comprehensive Digital Marketing certification program.',
    icon: FaLightbulb,
    type: 'Certification',
  },
  {
    date: '2024',
    title: '2nd Position in Project Showcase',
    institution: 'Brainstorming Week, BUBT CSE Dept',
    description: 'Awarded 2nd position for an outstanding project showcase, demonstrating creative problem-solving and technical innovation.',
    icon: FaAward,
    type: 'Achievement',
  },
  {
    date: '2019',
    title: 'Higher Secondary Certificate (HSC) — GPA: 5.00',
    institution: 'Dhaka Udyan Government College',
    description: 'Completed higher secondary education with a focus on science and mathematics, laying a strong foundation for engineering studies.',
    icon: FaGraduationCap,
    type: 'Education',
  },
  {
    date: '2019',
    title: 'Best Talent of the Year',
    institution: 'Creative Talent Search, Govt. of Bangladesh',
    description: 'Honored with the Best Talent of the Year award recognizing well-rounded capabilities and creativity.',
    icon: FaAward,
    type: 'Achievement',
  },
  {
    date: '2017',
    title: 'Secondary School Certificate (SSC) — GPA: 4.78',
    institution: 'Moharkaya High School',
    description: 'Completed secondary education, where I first discovered my passion for technology and problem-solving.',
    icon: FaGraduationCap,
    type: 'Education',
  },
];

const TimelineSection = () => {
  return (
    <section
      id="timeline"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-eyebrow mb-4">Experience &amp; Education</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Academic foundations, milestones, and recognition along the way.
          </p>
        </motion.div>

        <div className="relative pl-7 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-[var(--border-strong)]">
          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={`${event.title}-${index}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Node dot */}
                <span
                  className="absolute -left-7 sm:-left-10 top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white text-xs shadow-sm ring-4 ring-[var(--bg-base)]"
                  style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
                >
                  <Icon aria-hidden="true" />
                </span>

                <div className="surface-card rounded-2xl p-5 sm:p-6 hover:border-[var(--accent-primary)]/45 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-semibold text-[var(--accent-primary)]">
                      {event.date}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] border border-[var(--border)]">
                      {event.type}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-1">
                    {event.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[var(--accent-secondary)] mb-2.5">
                    {event.institution}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
