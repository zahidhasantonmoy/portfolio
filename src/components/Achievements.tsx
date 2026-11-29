"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiTag, FiMapPin, FiCalendar } from 'react-icons/fi';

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
    title: 'Digital Marketing (TAFE)',
    category: 'Professional Training',
    location: 'BUBT - TAFE',
    certificateStatus: 'Verified',
    date: 'Oct 20, 2025',
    position: 'Top Performer',
  },
  {
    title: 'Cyber Hygiene Training',
    category: 'Cybersecurity',
    location: 'Google.org & Asia Foundation',
    certificateStatus: 'Verified',
    date: 'Aug 08, 2025',
    position: 'Certified',
  },
  {
    title: 'Intro to Machine Learning',
    category: 'Data Science',
    location: 'Kaggle',
    certificateStatus: 'Verified',
    date: 'Nov 4, 2025',
    position: 'Completed',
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
    date: 'Nov 28, 2024',
    position: '2nd Place',
  },
  {
    title: 'Software Development Competition',
    category: 'University Competition',
    location: 'BUBT (SkillXchange)',
    certificateStatus: 'Verified',
    date: 'Nov 27, 2024',
    position: 'Participant',
  },
  {
    title: 'Creative Talent Search',
    category: 'Science',
    location: 'Govt. of Bangladesh',
    certificateStatus: 'Verified',
    date: 'Mar 18, 2019',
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
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="section-eyebrow mb-4">Recognition</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Credentials &amp; <span className="gradient-text">Awards</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Verified certifications, university competitions, and academic honors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((achievement, index) => (
            <motion.div
              key={`${achievement.title}-${index}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
              viewport={{ once: true }}
              className="surface-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/45 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center">
                    <FiAward className="w-4 h-4" aria-hidden="true" />
                  </span>
                  {achievement.position && (
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/20">
                      {achievement.position}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-4 leading-snug">
                  {achievement.title}
                </h3>
              </div>

              <div className="space-y-2 pt-3 border-t border-[var(--border)] text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-2">
                  <FiTag className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" aria-hidden="true" />
                  <span>{achievement.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMapPin className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" aria-hidden="true" />
                  <span>{achievement.location}</span>
                </div>
                {achievement.date && (
                  <div className="flex items-center gap-2">
                    <FiCalendar className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" aria-hidden="true" />
                    <span>{achievement.date}</span>
                  </div>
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
