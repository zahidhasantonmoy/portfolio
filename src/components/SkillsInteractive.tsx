"use client";

import React from "react";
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

const accentBands = [
  "from-[#03045E] to-[#0077B6]",
  "from-[#0077B6] to-[#00B4D8]",
  "from-[#00B4D8] to-[#0077B6]",
  "from-[#03045E] to-[#00B4D8]",
];

const SkillsInteractive = ({ skills }: SkillsInteractiveProps) => {
  const { setSelectedSkill, selectedSkill } = useFilter();

  const handleToggleSkill = (skill: string) => {
    const next = selectedSkill === skill ? null : skill;
    setSelectedSkill(next);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Filter Hint Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)]">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
          <FunnelIcon className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
          <span>
            Click any skill tag to highlight matching builds in the Projects showcase above.
          </span>
        </div>

        {selectedSkill && (
          <div className="flex items-center gap-2">
            <a
              href="#projects"
              className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Jump to Projects ↑
            </a>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#03045E] text-white dark:bg-[#00B4D8] dark:text-[#020520]"
            >
              <span>Filter: {selectedSkill}</span>
              <XMarkIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Domain Capability Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((group, idx) => (
          <div
            key={group.category}
            className="ocean-card rounded-3xl p-6 sm:p-7 relative overflow-hidden"
          >
            <div
              className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${
                accentBands[idx % accentBands.length]
              }`}
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${
                    accentBands[idx % accentBands.length]
                  } text-white flex items-center justify-center shadow-ocean-sm`}
                >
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
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--bg-surface-soft)] text-[var(--accent-primary)] border border-[var(--border)]">
                0{idx + 1}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const isSelected = selectedSkill === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleToggleSkill(item)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus-ring ${
                      isSelected
                        ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520] shadow-ocean-sm scale-[1.03]"
                        : "bg-[var(--bg-surface-soft)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:bg-[#CAF0F8]/70 dark:hover:bg-[#0077B6]/30"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsInteractive;
