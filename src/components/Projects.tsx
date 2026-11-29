"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowUpRight,
  FiGithub,
  FiFileText,
  FiGrid,
  FiList,
  FiMaximize2,
  FiX,
} from 'react-icons/fi';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { useFilter } from '@/context/FilterContext';
import { useAudio } from '@/hooks/useAudio';

const CASE_STUDY_MAP: Record<string, string> = {
  jerseyvault: 'jerseyvault',
};

interface Project {
  id: string;
  title: string;
  description: string;
  images: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
  technologies?: string[];
}

interface ProjectsProps {
  projects: Project[];
}

const Projects = ({ projects }: ProjectsProps) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { playClick } = useAudio();

  const rawCategories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category || 'General'))),
    [projects]
  );
  const categories = ['All', ...rawCategories];

  const getCategoryCount = (cat: string) =>
    cat === 'All'
      ? projects.length
      : projects.filter((p) => (p.category || 'General') === cat).length;

  const filteredProjects = useMemo(() => {
    const byCat =
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => (p.category || 'General') === selectedCategory);

    if (!selectedSkill) return byCat;
    const matching = byCat.filter((p) =>
      p.technologies?.some((t) => t.toLowerCase() === selectedSkill.toLowerCase())
    );
    const others = byCat.filter(
      (p) => !p.technologies?.some((t) => t.toLowerCase() === selectedSkill.toLowerCase())
    );
    return [...matching, ...others];
  }, [projects, selectedCategory, selectedSkill]);

  const showSpotlight =
    viewMode === 'grid' &&
    selectedCategory === 'All' &&
    !selectedSkill &&
    filteredProjects.length >= 3;

  const spotlightPool = showSpotlight ? filteredProjects.slice(0, 3) : [];
  const activeSpotlight = spotlightPool[spotlightIndex] ?? spotlightPool[0];
  const gridProjects = showSpotlight ? filteredProjects.slice(3) : filteredProjects;

  const getCaseStudySlug = (title: string) => {
    const key = title.toLowerCase().replace(/[^a-z0-9]/g, '');
    return CASE_STUDY_MAP[key];
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 border-t border-[var(--border)] relative overflow-hidden"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP HEADER ROW */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="section-eyebrow">02 / Selected Work</span>
              <span className="h-px flex-1 max-w-[100px] bg-[var(--border-strong)]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
              Systems built from{' '}
              <span className="gradient-text">concept to production.</span>
            </h2>
          </div>

          {/* Right: View Mode Switcher + Case Studies Shortcut */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-base)]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FiGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Showcase</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FiList className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Index</span>
              </button>
            </div>

            <Link
              href="/work"
              className="btn-ghost px-3.5 py-2 text-xs font-mono"
            >
              <span>Case Studies</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* CATEGORY FILTER RAIL + ACTIVE SKILL PILL */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((category) => {
              const count = getCategoryCount(category);
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    playClick();
                    setSelectedCategory(category);
                    setSpotlightIndex(0);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors focus-ring ${
                    isSelected
                      ? 'text-[var(--accent-on-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-base)] border border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-active-category"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[var(--accent-primary)] -z-0"
                    />
                  )}
                  <span className="relative z-10">
                    {category} <span className="opacity-70">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {selectedSkill && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono border border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <span>
                STACK: <strong>{selectedSkill}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Clear skill filter"
                className="hover:opacity-75"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* ═══════════════════════════════════════════════════════
            INTERACTIVE FLAGSHIP SPOTLIGHT STAGE (Top 3 Projects)
           ═══════════════════════════════════════════════════════ */}
        {showSpotlight && activeSpotlight && (
          <div className="mb-12 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-base)] overflow-hidden shadow-card">
            {/* Spotlight Selector Tabs */}
            <div className="px-4 sm:px-6 py-3 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-surface-elevated)]/40">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                Flagship Spotlight
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {spotlightPool.map((item, idx) => {
                  const active = idx === spotlightIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSpotlightIndex(idx);
                      }}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all ${
                        active
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-bold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                      }`}
                    >
                      0{idx + 1} · {item.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Spotlight Spread */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpotlight.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Media Showcase */}
                <div
                  onClick={() => setSelectedProject(activeSpotlight)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(activeSpotlight);
                    }
                  }}
                  className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-[var(--bg-surface)] overflow-hidden cursor-pointer group"
                >
                  {activeSpotlight.images?.[0] ? (
                    <Image
                      src={activeSpotlight.images[0]}
                      alt={activeSpotlight.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-mono text-sm text-[var(--text-muted)]">
                      {activeSpotlight.title}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider bg-black/55 backdrop-blur-md border border-white/15">
                      {activeSpotlight.category}
                      {activeSpotlight.images?.length > 1
                        ? ` · ${activeSpotlight.images.length} Screens`
                        : ''}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[11px] bg-black/55 group-hover:bg-emerald-400 group-hover:text-[#05231a] backdrop-blur-md border border-white/15 transition-colors">
                      <FiMaximize2 className="w-3 h-3" />
                      <span>Inspect</span>
                    </span>
                  </div>
                </div>

                {/* Details Column */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[var(--border)]">
                  <div className="space-y-4">
                    <div className="font-mono text-xs text-[var(--accent-primary)] font-semibold">
                      0{spotlightIndex + 1} / FEATURED BUILD
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {activeSpotlight.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-4">
                      {activeSpotlight.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(activeSpotlight.technologies || []).slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-2.5">
                    {activeSpotlight.liveUrl && (
                      <a
                        href={activeSpotlight.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary px-4 py-2.5 text-xs"
                      >
                        <span>Live Demo</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {getCaseStudySlug(activeSpotlight.title) && (
                      <Link
                        href={`/work/${getCaseStudySlug(activeSpotlight.title)}`}
                        className="btn-ghost px-3.5 py-2.5 text-xs"
                      >
                        <FiFileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Case Study</span>
                      </Link>
                    )}
                    {activeSpotlight.githubUrl && (
                      <a
                        href={activeSpotlight.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-3.5 py-2.5 text-xs"
                      >
                        <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeSpotlight)}
                      className="ml-auto font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      Full Specs &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════
            SHOWCASE BENTO GRID  OR  COMPACT ENGINEERING INDEX
           ═══════════════════════════════════════════════════════ */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridProjects.map((project, idx) => {
              const isDimmed = selectedSkill
                ? !project.technologies?.some(
                    (t) => t.toLowerCase() === selectedSkill.toLowerCase()
                  )
                : false;

              return (
                <div
                  key={project.id}
                  className={`transition-opacity duration-200 ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
                >
                  <ProjectCard
                    index={showSpotlight ? idx + 3 : idx}
                    category={project.category}
                    title={project.title}
                    description={project.description}
                    images={project.images}
                    technologies={project.technologies || []}
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                    onClick={() => {
                      playClick();
                      setSelectedProject(project);
                    }}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          /* Compact Engineering Index Table (Scan all 9+ projects in 3 seconds) */
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-base)] overflow-hidden">
            <div className="divide-y divide-[var(--border)]">
              {filteredProjects.map((project, idx) => {
                const csSlug = getCaseStudySlug(project.title);
                const isDimmed = selectedSkill
                  ? !project.technologies?.some(
                      (t) => t.toLowerCase() === selectedSkill.toLowerCase()
                    )
                  : false;

                return (
                  <div
                    key={project.id}
                    onClick={() => {
                      playClick();
                      setSelectedProject(project);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className={`p-4 sm:px-6 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center hover:bg-[var(--bg-surface)] transition-colors cursor-pointer group ${
                      isDimmed ? 'opacity-30' : 'opacity-100'
                    }`}
                  >
                    <span className="md:col-span-1 font-mono text-xs text-[var(--accent-primary)] font-semibold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="md:col-span-4 min-w-0">
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                        {project.description}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)]">
                        {project.category}
                      </span>
                    </div>

                    <div className="md:col-span-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {(project.technologies || []).slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    <div className="md:col-span-2 flex items-center md:justify-end gap-3 text-xs font-mono">
                      {csSlug && (
                        <Link
                          href={`/work/${csSlug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[var(--accent-secondary)] hover:underline"
                        >
                          Study
                        </Link>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-0.5 text-[var(--accent-primary)] font-semibold hover:underline"
                        >
                          <span>Live</span>
                          <FiArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              isOpen={!!selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
