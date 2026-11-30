'use client';

import React, { useMemo, useState } from 'react';
import {
  FiServer,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiTrendingUp,
  FiArrowUpRight,
  FiX,
  FiTerminal,
  FiSearch,
  FiBarChart2,
  FiShare2,
  FiFileText,
  FiLock,
  FiDatabase,
  FiCode,
} from 'react-icons/fi';
import { FaJava } from 'react-icons/fa';
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiRedux,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiPhp,
  SiMysql,
  SiWordpress,
  SiPython,
  SiCplusplus,
  SiFlutter,
  SiFirebase,
  SiSupabase,
  SiDocker,
  SiNumpy,
  SiPandas,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiPytorch,
  SiGoogleanalytics,
  SiJsonwebtokens,
} from 'react-icons/si';
import { useFilter } from '@/context/FilterContext';
import { useAudio } from '@/hooks/useAudio';
import type { SkillCategory, LinkedProjectSummary } from './SkillSection';

interface SkillsInteractiveProps {
  skills: SkillCategory[];
  projects?: LinkedProjectSummary[];
}

interface CategoryMeta {
  shortLabel: string;
  tagline: string;
  accent: 'primary' | 'secondary';
  icon: React.ComponentType<{ className?: string }>;
  priority: number;
}

const CATEGORY_META: Record<string, CategoryMeta> = {
  'mern stack & backend': {
    shortLabel: 'MERN & Backend',
    tagline: 'REST APIs, authentication, state architecture & production databases.',
    accent: 'primary',
    icon: FiServer,
    priority: 0,
  },
  'data science & ai': {
    shortLabel: 'Data & AI',
    tagline: 'Predictive regression models, neural pipelines & autonomous AI agents.',
    accent: 'secondary',
    icon: FiCpu,
    priority: 1,
  },
  'web development': {
    shortLabel: 'Web Platform',
    tagline: 'SSR interfaces, responsive design systems & full-stack web apps.',
    accent: 'primary',
    icon: FiGlobe,
    priority: 2,
  },
  'programming & frameworks': {
    shortLabel: 'Mobile & Systems',
    tagline: 'Cross-platform Flutter apps, cloud BaaS, containers & core languages.',
    accent: 'primary',
    icon: FiLayers,
    priority: 3,
  },
  'digital marketing': {
    shortLabel: 'Growth & SEO',
    tagline: 'Technical SEO, analytics instrumentation & acquisition funnels.',
    accent: 'secondary',
    icon: FiTrendingUp,
    priority: 4,
  },
};

const SKILL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  mongodb: SiMongodb,
  'express.js': SiExpress,
  react: SiReact,
  'node.js': SiNodedotjs,
  'rest api': FiTerminal,
  mongoose: FiDatabase,
  'jwt auth': SiJsonwebtokens,
  redux: SiRedux,
  typescript: SiTypescript,
  html: SiHtml5,
  css: SiCss3,
  javascript: SiJavascript,
  'next.js': SiNextdotjs,
  'tailwind css': SiTailwindcss,
  php: SiPhp,
  sql: SiMysql,
  wordpress: SiWordpress,
  python: SiPython,
  java: FaJava,
  'c++': SiCplusplus,
  flutter: SiFlutter,
  firebase: SiFirebase,
  supabase: SiSupabase,
  docker: SiDocker,
  numpy: SiNumpy,
  pandas: SiPandas,
  tensorflow: SiTensorflow,
  keras: SiKeras,
  'scikit-learn': SiScikitlearn,
  pytorch: SiPytorch,
  matplotlib: FiBarChart2,
  seo: FiSearch,
  sem: FiTrendingUp,
  'social media marketing': FiShare2,
  'content marketing': FiFileText,
  'google analytics': SiGoogleanalytics,
  security: FiLock,
};

function getCategoryMeta(category: string, fallbackIndex: number): CategoryMeta {
  const key = category.toLowerCase().trim();
  if (CATEGORY_META[key]) return CATEGORY_META[key];
  return {
    shortLabel: category,
    tagline: 'Production tools and engineering workflows.',
    accent: fallbackIndex % 2 === 1 ? 'secondary' : 'primary',
    icon: FiCode,
    priority: 50 + fallbackIndex,
  };
}

function getSkillIcon(skill: string): React.ComponentType<{ className?: string }> {
  return SKILL_ICON_MAP[skill.toLowerCase().trim()] || FiCode;
}

function skillMatchesProject(skill: string, project: LinkedProjectSummary): boolean {
  const target = skill.toLowerCase().trim();
  const techs = (project.technologies || []).map((t) => t.toLowerCase().trim());
  if (techs.includes(target)) return true;
  if (target === 'sql' && techs.some((t) => t.includes('sql'))) return true;
  if (target === 'java' && techs.some((t) => t.includes('java') && !t.includes('javascript'))) {
    return true;
  }
  return false;
}

function getSafeImageUrl(src?: string): string {
  if (!src) return '';
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
  return encodeURI(src);
}

const SkillsInteractive = ({ skills, projects = [] }: SkillsInteractiveProps) => {
  const { setSelectedSkill, selectedSkill } = useFilter();
  const { playClick } = useAudio();
  const [activeDiscipline, setActiveDiscipline] = useState<string>('All');

  const orderedGroups = useMemo(() => {
    return [...skills]
      .map((grp, idx) => ({
        ...grp,
        meta: getCategoryMeta(grp.category, idx),
      }))
      .sort((a, b) => a.meta.priority - b.meta.priority);
  }, [skills]);

  const totalSkills = useMemo(
    () => orderedGroups.reduce((acc, grp) => acc + grp.items.length, 0),
    [orderedGroups]
  );

  const projectCountBySkill = useMemo(() => {
    const counts = new Map<string, number>();
    orderedGroups.forEach((grp) => {
      grp.items.forEach((item) => {
        const count = projects.filter((p) => skillMatchesProject(item, p)).length;
        counts.set(item.toLowerCase(), count);
      });
    });
    return counts;
  }, [orderedGroups, projects]);

  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return projects.filter((p) => skillMatchesProject(selectedSkill, p));
  }, [selectedSkill, projects]);

  const visibleGroups = useMemo(() => {
    if (activeDiscipline === 'All') return orderedGroups;
    return orderedGroups.filter((g) => g.category === activeDiscipline);
  }, [orderedGroups, activeDiscipline]);

  const handleToggleSkill = (skill: string) => {
    const next = selectedSkill === skill ? null : skill;
    setSelectedSkill(next);
    playClick();
  };

  const handleSelectDiscipline = (cat: string) => {
    setActiveDiscipline(cat);
    playClick();
  };

  const getBentoColSpan = (index: number, total: number): string => {
    if (activeDiscipline !== 'All') return 'lg:col-span-12';
    if (total === 5) {
      if (index === 0) return 'lg:col-span-7';
      if (index === 1) return 'lg:col-span-5';
      return 'lg:col-span-4';
    }
    if (total === 4) {
      return index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
    }
    return 'lg:col-span-6';
  };

  return (
    <div className="relative">
      {/* ═════════════════════════════════════════════════════════════════
          TOP EDITORIAL MASTHEAD & DISCIPLINE FILTER RAIL
         ═════════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="section-eyebrow">03 / Technical Stack</span>
            <span className="h-px flex-1 max-w-[100px] bg-[var(--border-strong)]" />
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {totalSkills} tools · {orderedGroups.length} domains
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
            Engineering stack built for{' '}
            <span className="gradient-text">production speed.</span>
          </h2>
        </div>

        {/* Discipline Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectDiscipline('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all focus-ring border ${
              activeDiscipline === 'All'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface)] border-[var(--border)] hover:border-[var(--border-strong)]'
            }`}
          >
            All <span className="opacity-75 ml-0.5">{totalSkills}</span>
          </button>

          {orderedGroups.map((group) => {
            const isSelected = activeDiscipline === group.category;
            return (
              <button
                key={group.category}
                type="button"
                onClick={() => handleSelectDiscipline(group.category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all focus-ring border ${
                  isSelected
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface)] border-[var(--border)] hover:border-[var(--border-strong)]'
                }`}
              >
                {group.meta.shortLabel}{' '}
                <span className="opacity-75 ml-0.5">{group.items.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════════
          LIVE SKILL-TO-PROJECT PROOF BAR
         ═════════════════════════════════════════════════════════════════ */}
      {selectedSkill ? (
        <div
          className="mb-8 rounded-2xl border border-[var(--accent-primary)]/40 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"
          style={{ background: 'var(--accent-soft)' }}
        >
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-mono text-xs font-bold">
              {React.createElement(getSkillIcon(selectedSkill), {
                className: 'w-3.5 h-3.5',
              })}
              <span>{selectedSkill}</span>
            </span>

            {matchedProjects.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  Shipped in {matchedProjects.length}{' '}
                  {matchedProjects.length === 1 ? 'project' : 'projects'}:
                </span>
                {matchedProjects.map((proj) => {
                  const thumb = getSafeImageUrl(proj.images?.[0]);
                  return (
                    <a
                      key={proj.id}
                      href="#projects"
                      className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)] transition-colors text-xs font-medium text-[var(--text-primary)]"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt=""
                          aria-hidden="true"
                          className="w-6 h-4 rounded object-cover flex-shrink-0"
                        />
                      )}
                      <span className="truncate max-w-[140px]">{proj.title}</span>
                    </a>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Core production capability used across full-stack architecture &amp; client workflows.
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {matchedProjects.length > 0 && (
              <a
                href="#projects"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Open in Selected Work</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setSelectedSkill(null);
                playClick();
              }}
              aria-label="Clear selected skill"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <FiX className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
            <span>
              Click any technology pill to cross-filter live builds in Selected Work above
            </span>
          </div>
          <span className="hidden sm:inline">
            Dot indicator = featured in portfolio projects
          </span>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════════
          ASYMMETRICAL ARCHITECTURAL CAPABILITY BENTO (7/5 + 4/4/4)
         ═════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {visibleGroups.map((group, idx) => {
          const IconComponent = group.meta.icon;
          const isSecondary = group.meta.accent === 'secondary';
          const isSpotlight = activeDiscipline !== 'All';
          const isPrimaryHeroCard = activeDiscipline === 'All' && idx === 0;
          const indexLabel = String(
            orderedGroups.findIndex((g) => g.category === group.category) + 1
          ).padStart(2, '0');

          return (
            <div
              key={group.category}
              className={`${getBentoColSpan(idx, visibleGroups.length)} relative rounded-3xl border border-[var(--border)] hover:border-[var(--border-strong)] transition-all duration-200 overflow-hidden p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-card`}
              style={{ background: 'var(--bg-surface)' }}
            >
              {/* Subtle corner ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-[90px] opacity-[0.12]"
                style={{
                  background: isSecondary
                    ? 'radial-gradient(circle, var(--accent-secondary), transparent 70%)'
                    : 'radial-gradient(circle, var(--accent-primary), transparent 70%)',
                }}
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono text-[11px] font-bold tracking-wider"
                      style={{
                        color: isSecondary ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                      }}
                    >
                      {indexLabel}
                    </span>
                    {isPrimaryHeroCard && (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
                        Core Pillar
                      </span>
                    )}
                    {activeDiscipline === 'All' && idx === 1 && (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] font-semibold">
                        AI &amp; ML
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {group.category}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
                    {group.meta.tagline}
                  </p>
                </div>

                {/* Architectural Domain Icon Badge */}
                <div
                  className="w-11 h-11 rounded-2xl border flex items-center justify-center flex-shrink-0"
                  style={{
                    background: isSecondary
                      ? 'var(--accent-secondary-soft)'
                      : 'var(--accent-soft)',
                    borderColor: isSecondary
                      ? 'color-mix(in srgb, var(--accent-secondary) 28%, transparent)'
                      : 'color-mix(in srgb, var(--accent-primary) 28%, transparent)',
                    color: isSecondary ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                  }}
                >
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              {/* Interactive Skill Chips Matrix */}
              <div
                className={`relative z-10 flex flex-wrap ${
                  isSpotlight ? 'gap-2.5' : 'gap-2'
                }`}
              >
                {group.items.map((item) => {
                  const SkillIcon = getSkillIcon(item);
                  const isActive = selectedSkill === item;
                  const linkedCount = projectCountBySkill.get(item.toLowerCase()) || 0;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleToggleSkill(item)}
                      style={{
                        color: isActive ? 'var(--accent-on-primary)' : 'var(--text-primary)',
                        background: isActive ? 'var(--accent-primary)' : 'var(--bg-base)',
                      }}
                      className={`group/chip inline-flex items-center gap-2 rounded-xl border font-medium transition-all duration-150 focus-ring cursor-pointer ${
                        isSpotlight ? 'px-4 py-2.5 text-sm' : 'px-3 py-2 text-xs sm:text-[13px]'
                      } ${
                        isActive
                          ? 'border-transparent font-semibold shadow-sm'
                          : 'border-[var(--border)] hover:border-[var(--accent-primary)] hover:-translate-y-0.5'
                      }`}
                    >
                      <SkillIcon
                        className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                          isActive
                            ? 'opacity-100'
                            : isSecondary
                              ? 'text-[var(--accent-secondary)] opacity-85 group-hover/chip:opacity-100'
                              : 'text-[var(--accent-primary)] opacity-85 group-hover/chip:opacity-100'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                      {linkedCount > 0 && (
                        <span
                          title={`Used in ${linkedCount} portfolio ${
                            linkedCount === 1 ? 'project' : 'projects'
                          }`}
                          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            isActive
                              ? 'bg-[var(--accent-on-primary)]'
                              : isSecondary
                                ? 'bg-[var(--accent-secondary)]'
                                : 'bg-[var(--accent-primary)]'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Subtle Footer Count Strip */}
              <div className="relative z-10 pt-4 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>{group.items.length} technologies</span>
                <span>
                  {
                    group.items.filter(
                      (i) => (projectCountBySkill.get(i.toLowerCase()) || 0) > 0
                    ).length
                  }{' '}
                  linked to builds
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ═════════════════════════════════════════════════════════════════
          END-TO-END ENGINEERING ARCHITECTURE STRIP
         ═════════════════════════════════════════════════════════════════ */}
      <div className="mt-10 pt-8 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            01 · Frontend &amp; Mobile
          </span>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Next.js, React, TypeScript &amp; Flutter
          </p>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Fast, accessible interfaces engineered for responsive web &amp; native mobile devices.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            02 · Backend &amp; Cloud Data
          </span>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Node.js, Express, MongoDB &amp; Supabase
          </p>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Structured relational &amp; document schemas with JWT auth, real-time APIs &amp; Docker.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-secondary)] font-semibold">
            03 · AI Systems &amp; Growth
          </span>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Python, Scikit-learn, PyTorch &amp; Technical SEO
          </p>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Turning raw datasets into predictive models, AI agent workflows &amp; measurable traffic.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkillsInteractive;
