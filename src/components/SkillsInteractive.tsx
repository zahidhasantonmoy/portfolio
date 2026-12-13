"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useFilter } from "@/context/FilterContext";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaBullhorn,
  FaLayerGroup,
} from "react-icons/fa";
import { XMarkIcon, FunnelIcon } from "@heroicons/react/24/outline";

interface SkillCategory {
  category: string;
  items: string[];
}

interface SkillsInteractiveProps {
  skills: SkillCategory[];
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

const getCategoryIcon = (category: string) => {
  const lower = category.toLowerCase();
  if (lower.includes("web") || lower.includes("front")) return <FaCode />;
  if (lower.includes("framework") || lower.includes("program") || lower.includes("lang"))
    return <FaLaptopCode />;
  if (lower.includes("data") || lower.includes("ai") || lower.includes("ml"))
    return <FaDatabase />;
  if (lower.includes("marketing") || lower.includes("seo")) return <FaBullhorn />;
  return <FaLayerGroup />;
};

const SkillsInteractive = ({ skills }: SkillsInteractiveProps) => {
  const { setSelectedSkill, selectedSkill } = useFilter();
  const prefersReduced = useReducedMotion();

  const handleToggleSkill = (skill: string) => {
    const next = selectedSkill === skill ? null : skill;
    setSelectedSkill(next);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Filter Hint Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
          <FunnelIcon
            className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0"
            aria-hidden="true"
          />
          <span>
            Tap any skill to highlight matching projects in the showcase above.
          </span>
        </div>

        {selectedSkill && (
          <div className="flex items-center gap-2.5">
            <a
              href="#projects"
              className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Jump to Projects ↑
            </a>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#111827] dark:bg-[#FAF9F6] text-[#FAF9F6] dark:text-[#0C0E14] cursor-pointer"
            >
              <span>Filter: {selectedSkill}</span>
              <XMarkIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Warm Editorial Domain Capability Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: prefersReduced ? 0 : idx * 0.06,
              ease: SILK_EASE,
            }}
            className="group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-md p-6 sm:p-7 relative overflow-hidden transition-all duration-300"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center group-hover:scale-105 transition-transform">
                  {getCategoryIcon(group.category)}
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {group.items.length} capabilities
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--bg-surface-soft)] text-[var(--accent-primary)] border border-[var(--border)]">
                0{idx + 1}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const isSelected = selectedSkill === item;
                return (
                  <motion.button
                    key={item}
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    onClick={() => handleToggleSkill(item)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 focus-ring cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-r from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] shadow-editorial-sm"
                        : "bg-[var(--bg-surface-soft)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-tint)]"
                    }`}
                  >
                    {item}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SkillsInteractive;
