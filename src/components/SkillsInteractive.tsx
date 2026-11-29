'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiX } from 'react-icons/fi';
import { useFilter } from '@/context/FilterContext';

interface SkillCategory {
  category: string;
  items: string[];
}

interface SkillsInteractiveProps {
  skills: SkillCategory[];
}

const SkillsInteractive = ({ skills }: SkillsInteractiveProps) => {
  const { setSelectedSkill, selectedSkill } = useFilter();

  const totalSkills = skills.reduce((acc, grp) => acc + grp.items.length, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left Sticky Architectural Column */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
        <span className="section-eyebrow">03 / Technical Stack</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
          Tools I engineer with daily
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Spanning {skills.length} core disciplines and {totalSkills}+ technologies. Select any skill to highlight matching builds in the Projects section above.
        </p>

        {selectedSkill && (
          <div className="p-4 rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent-primary)] font-semibold">
                ACTIVE FILTER: {selectedSkill}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Clear active skill filter"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <FiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View highlighted projects</span>
            </a>
          </div>
        )}
      </div>

      {/* Right Hairline Discipline Ledger (No nested boxed cards!) */}
      <div className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {skills.map((group, idx) => {
          const indexNum = String(idx + 1).padStart(2, '0');
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              viewport={{ once: true }}
              className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
            >
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--accent-primary)] font-semibold">
                  {indexNum}
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {group.category}
                </h3>
              </div>

              <div className="sm:col-span-7 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const active = selectedSkill === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedSkill(active ? null : item)}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium border transition-all duration-150 focus-ring ${
                        active
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-semibold'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsInteractive;
