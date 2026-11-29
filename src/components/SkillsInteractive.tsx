'use client';

import { useEffect, useRef, useState } from 'react';
import TagCloud from 'TagCloud';
import { motion } from 'framer-motion';
import { useFilter } from '@/context/FilterContext';
import { FaCode, FaLaptopCode, FaDatabase, FaBullhorn, FaLayerGroup } from 'react-icons/fa';

interface SkillCategory {
  category: string;
  items: string[];
}

interface SkillsInteractiveProps {
  skills: SkillCategory[];
}

const getCategoryIcon = (category: string) => {
  const lower = category.toLowerCase();
  if (lower.includes('web')) return <FaCode className="w-4 h-4" />;
  if (lower.includes('framework') || lower.includes('program')) return <FaLaptopCode className="w-4 h-4" />;
  if (lower.includes('data') || lower.includes('ai')) return <FaDatabase className="w-4 h-4" />;
  if (lower.includes('marketing')) return <FaBullhorn className="w-4 h-4" />;
  return <FaLayerGroup className="w-4 h-4" />;
};

const SkillsInteractive = ({ skills }: SkillsInteractiveProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setSelectedSkill, selectedSkill } = useFilter();
  const selectedSkillRef = useRef(selectedSkill);
  selectedSkillRef.current = selectedSkill;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';

    const allSkills = skills.flatMap((c) => c.items);
    const texts = allSkills.length > 0 ? allSkills : ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python'];

    const options = {
      radius:
        typeof window !== 'undefined' && window.innerWidth < 640
          ? 120
          : typeof window !== 'undefined' && window.innerWidth < 1024
            ? 175
            : 220,
      maxSpeed: 'normal',
      initSpeed: 'normal',
      direction: 135,
      keep: true,
      useContainerInlineStyles: false,
      containerClass: 'tagcloud-container',
      itemClass: 'tagcloud-item',
    };

    let clickHandler: ((e: Event) => void) | null = null;
    let tagContainer: Element | null = null;

    try {
      // @ts-ignore
      TagCloud(containerRef.current, texts, options);

      tagContainer = containerRef.current.querySelector('.tagcloud-container');
      if (tagContainer) {
        clickHandler = (e: Event) => {
          const target = e.target as HTMLElement;
          if (target.classList.contains('tagcloud-item')) {
            const text = target.innerText;
            setSelectedSkill(selectedSkillRef.current === text ? null : text);
          }
        };
        tagContainer.addEventListener('click', clickHandler);
      }
    } catch (error) {
      console.error('TagCloud init failed:', error);
    }

    return () => {
      if (tagContainer && clickHandler) {
        tagContainer.removeEventListener('click', clickHandler);
      }
    };
  }, [skills, setSelectedSkill]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Categorized Skill Matrix */}
      <div className="lg:col-span-7">
        <div className="surface-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[var(--border)]">
            <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              Technical Expertise
            </h3>
            {selectedSkill && (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500/20 transition-colors"
              >
                Clear: {selectedSkill} &times;
              </button>
            )}
          </div>

          <div className="space-y-4">
            {skills.map((skillGroup, idx) => {
              const isHighlighted = activeCategory === skillGroup.category;
              return (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                  viewport={{ once: true }}
                  onMouseEnter={() => setActiveCategory(skillGroup.category)}
                  onMouseLeave={() => setActiveCategory(null)}
                  className={`p-4 rounded-xl border transition-colors duration-200 ${
                    isHighlighted
                      ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-soft)]'
                      : 'border-[var(--border)] bg-[var(--bg-base)]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      {getCategoryIcon(skillGroup.category)}
                    </span>
                    <h4 className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                      {skillGroup.category}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((item) => {
                      const active = selectedSkill === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSkill(active ? null : item);
                          }}
                          className={`px-3 py-1 text-xs sm:text-sm font-medium rounded-lg border transition-all duration-150 focus-ring ${
                            active
                              ? 'text-white border-transparent shadow-sm'
                              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                          }`}
                          style={
                            active
                              ? { background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))' }
                              : undefined
                          }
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
      </div>

      {/* Right: Interactive 3D Skill Orbit */}
      <div className="lg:col-span-5 flex items-center justify-center">
        <div className="surface-card rounded-2xl w-full min-h-[340px] sm:min-h-[440px] flex flex-col items-center justify-center relative overflow-hidden p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 blur-[90px]"
            style={{ background: 'radial-gradient(circle, var(--accent-primary), transparent 65%)' }}
          />
          <div
            ref={containerRef}
            className="relative z-10 text-sm sm:text-base font-semibold cursor-pointer text-[var(--text-secondary)]"
          />
          <p className="relative z-10 text-[11px] font-mono text-[var(--text-muted)] mt-2">
            Interactive Orbit &middot; Click any node to filter projects
          </p>
        </div>
      </div>

      <style jsx global>{`
        .tagcloud-container {
          font-family: var(--font-inter), 'Inter', sans-serif;
        }
        .tagcloud-item {
          display: inline-block;
          will-change: transform, opacity;
          cursor: pointer;
          color: inherit;
          transition: color 0.18s ease;
        }
        .tagcloud-item:hover {
          color: var(--accent-primary) !important;
        }
      `}</style>
    </div>
  );
};

export default SkillsInteractive;
