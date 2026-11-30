"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowUpRight,
  FiGithub,
  FiFileText,
  FiMaximize2,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiGlobe,
  FiSmartphone,
} from 'react-icons/fi';
import ProjectModal from './ProjectModal';
import { useFilter } from '@/context/FilterContext';
import { useAudio } from '@/hooks/useAudio';

const CASE_STUDY_MAP: Record<string, string> = {
  jerseyvault: 'jerseyvault',
};

// Prioritize flagship visual builds first when showing the default showcase
const PRIORITY_ORDER = [
  'jerseyvault',
  'curiouscartbd',
  'localdroppro',
  'vortexshield',
  'goldpricepredictor',
  'flexpath',
  'smartdrainagesystem',
  'halarnati',
  'offenseorbit',
];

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

function getCleanSummary(raw: string): string {
  if (!raw) return '';
  const paragraphs = raw
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 20 && !/^([⚙️👤🔐📲💬🛡️💼📥📊🔧🤖🌐📈]|Key Features|Functionalities)/i.test(p));
  return paragraphs[0] || raw.slice(0, 220);
}

function getDisplayHost(url?: string): string {
  if (!url) return 'preview.local';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const Projects = ({ projects }: ProjectsProps) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProjectId, setActiveProjectId] = useState<string>('');
  const [stageImageIdx, setStageImageIdx] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { playClick, playHover } = useAudio();

  // Sort projects so strongest flagship builds appear first
  const orderedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      const keyA = a.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      const keyB = b.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      const idxA = PRIORITY_ORDER.indexOf(keyA);
      const idxB = PRIORITY_ORDER.indexOf(keyB);
      const rankA = idxA === -1 ? 999 : idxA;
      const rankB = idxB === -1 ? 999 : idxB;
      return rankA - rankB;
    });
  }, [projects]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(orderedProjects.map((p) => p.category || 'General')));
    return ['All', ...unique];
  }, [orderedProjects]);

  const getCategoryCount = (cat: string) =>
    cat === 'All'
      ? orderedProjects.length
      : orderedProjects.filter((p) => (p.category || 'General') === cat).length;

  const filteredProjects = useMemo(() => {
    const byCat =
      selectedCategory === 'All'
        ? orderedProjects
        : orderedProjects.filter((p) => (p.category || 'General') === selectedCategory);

    if (!selectedSkill) return byCat;
    const matching = byCat.filter((p) =>
      p.technologies?.some((t) => t.toLowerCase() === selectedSkill.toLowerCase())
    );
    return matching.length > 0 ? matching : byCat;
  }, [orderedProjects, selectedCategory, selectedSkill]);

  const activeProject = useMemo(() => {
    return filteredProjects.find((p) => p.id === activeProjectId) ?? filteredProjects[0];
  }, [filteredProjects, activeProjectId]);

  useEffect(() => {
    if (filteredProjects.length > 0 && !filteredProjects.some((p) => p.id === activeProjectId)) {
      setActiveProjectId(filteredProjects[0].id);
      setStageImageIdx(0);
    }
  }, [filteredProjects, activeProjectId]);

  useEffect(() => {
    setStageImageIdx(0);
  }, [activeProject?.id]);

  const getCaseStudySlug = (title: string) =>
    CASE_STUDY_MAP[title.toLowerCase().replace(/[^a-z0-9]/g, '')];

  const isMobileShowcase =
    activeProject?.category?.toLowerCase().includes('mobile') ||
    activeProject?.title?.toLowerCase().includes('flexpath');

  const activeImages = activeProject?.images?.length ? activeProject.images : [];
  const activeImageSrc = activeImages[stageImageIdx] || activeImages[0];

  const handleSelectProject = (proj: Project) => {
    playClick();
    setActiveProjectId(proj.id);
    setStageImageIdx(0);
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 border-t border-[var(--border)] relative overflow-hidden"
      style={{ background: 'var(--bg-surface)' }}
    >
      {/* Subtle architectural spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[560px] h-[300px] rounded-full blur-[140px] opacity-10"
        style={{ background: 'radial-gradient(circle, var(--accent-secondary), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* TOP HEADER & CATEGORY RAIL */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="section-eyebrow">02 / Selected Work</span>
              <span className="h-px flex-1 max-w-[100px] bg-[var(--border-strong)]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
              Interactive showcase of{' '}
              <span className="gradient-text">shipped systems.</span>
            </h2>
          </div>

          {/* Segmented Category Pills */}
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
                  }}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors focus-ring ${
                    isSelected
                      ? 'text-[var(--accent-on-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-base)] border border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[var(--accent-primary)]"
                    />
                  )}
                  <span className="relative z-10">
                    {category} <span className="opacity-70">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Pill (when triggered from Section 03) */}
        {selectedSkill && (
          <div className="mb-8 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-[var(--accent-primary)]/35 bg-[var(--accent-soft)] text-xs font-mono text-[var(--accent-primary)]">
            <span>
              SHOWING BUILDS USING: <strong>{selectedSkill}</strong> ({filteredProjects.length})
            </span>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1 hover:underline font-semibold"
            >
              <FiX className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        )}

        {/* ═════════════════════════════════════════════════════════════════
            INTERACTIVE SPLIT-STAGE STUDIO (Master Index Left · Stage Right)
           ═════════════════════════════════════════════════════════════════ */}
        {activeProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT 5 COLUMNS — Interactive Numbered Project Index */}
            <div className="lg:col-span-5">
              {/* Mobile horizontal selector pills */}
              <div className="flex lg:hidden gap-2 overflow-x-auto pb-3 -mx-1 px-1">
                {filteredProjects.map((project, idx) => {
                  const isActive = project.id === activeProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleSelectProject(project)}
                      className={`flex-shrink-0 px-3.5 py-2 rounded-xl font-mono text-xs border transition-all ${
                        isActive
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold'
                          : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border)]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {project.title}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Interactive Ledger */}
              <div className="hidden lg:block border-t border-b border-[var(--border)] divide-y divide-[var(--border)]">
                {filteredProjects.map((project, idx) => {
                  const isActive = project.id === activeProject.id;
                  const csSlug = getCaseStudySlug(project.title);

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleSelectProject(project)}
                      onMouseEnter={() => {
                        playHover();
                        setActiveProjectId(project.id);
                      }}
                      className={`w-full text-left py-4 px-4 -mx-1 rounded-xl transition-all duration-200 flex items-center justify-between gap-4 relative group focus-ring ${
                        isActive
                          ? 'bg-[var(--bg-base)] shadow-sm'
                          : 'hover:bg-[var(--bg-base)]/50'
                      }`}
                    >
                      {/* Glowing active left bar */}
                      {isActive && (
                        <motion.span
                          layoutId="active-project-rail"
                          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                          className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-[var(--accent-primary)]"
                        />
                      )}

                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`font-mono text-xs flex-shrink-0 transition-colors ${
                            isActive
                              ? 'text-[var(--accent-primary)] font-bold'
                              : 'text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3
                              className={`font-display text-base font-bold truncate transition-colors ${
                                isActive
                                  ? 'text-[var(--text-primary)]'
                                  : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {project.title}
                            </h3>
                            {csSlug && (
                              <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] font-semibold flex-shrink-0">
                                Case Study
                              </span>
                            )}
                          </div>
                          <p className="font-mono text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                            {project.category} &middot; {(project.technologies || []).slice(0, 3).join(' · ')}
                          </p>
                        </div>
                      </div>

                      <FiArrowUpRight
                        className={`w-4 h-4 flex-shrink-0 transition-all ${
                          isActive
                            ? 'text-[var(--accent-primary)] translate-x-0.5 -translate-y-0.5'
                            : 'text-[var(--text-muted)] opacity-0 group-hover:opacity-100'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Subtle helper note on desktop */}
              <p className="hidden lg:block font-mono text-[11px] text-[var(--text-muted)] mt-4">
                Hover or click any project to inspect live preview &amp; specs &rarr;
              </p>
            </div>

            {/* RIGHT 7 COLUMNS (STICKY) — Giant Device-Aware Cinema Stage */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-base)] overflow-hidden shadow-card">
                {/* Browser / Mobile Studio Top Bar */}
                <div className="px-4 sm:px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-surface-elevated)]/60 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
                  </div>

                  {/* URL / Platform Pill */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-secondary)] max-w-[240px] sm:max-w-xs truncate">
                    {isMobileShowcase ? (
                      <FiSmartphone className="w-3 h-3 text-[var(--accent-primary)] flex-shrink-0" />
                    ) : (
                      <FiGlobe className="w-3 h-3 text-[var(--accent-primary)] flex-shrink-0" />
                    )}
                    <span className="truncate">
                      {activeProject.liveUrl
                        ? getDisplayHost(activeProject.liveUrl)
                        : `${activeProject.title.toLowerCase().replace(/\s+/g, '-')}.app`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalProject(activeProject)}
                    aria-label="Open full project gallery and specs"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface)] transition-colors"
                  >
                    <FiMaximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Expand</span>
                  </button>
                </div>

                {/* Live Device-Aware Visual Canvas */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProject.id}-${stageImageIdx}`}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.2 }}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#080b12] group cursor-pointer"
                    onClick={() => setModalProject(activeProject)}
                  >
                    {activeImageSrc ? (
                      isMobileShowcase ? (
                        /* Mobile App Studio Frame — prevents awkward vertical screenshot cropping */
                        <>
                          <Image
                            src={activeImageSrc}
                            alt=""
                            fill
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            className="object-cover blur-2xl opacity-30 scale-110"
                          />
                          <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                            <div className="relative h-full aspect-[9/19] rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black">
                              <Image
                                src={activeImageSrc}
                                alt={activeProject.title}
                                fill
                                sizes="260px"
                                className="object-cover"
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <Image
                          src={activeImageSrc}
                          alt={activeProject.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-sm text-[var(--text-muted)]">
                        {activeProject.title}
                      </div>
                    )}

                    {/* Multi-screen carousel arrows right on stage */}
                    {activeImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setStageImageIdx(
                              (prev) => (prev - 1 + activeImages.length) % activeImages.length
                            );
                          }}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md border border-white/15 text-white inline-flex items-center justify-center transition-colors"
                        >
                          <FiChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setStageImageIdx((prev) => (prev + 1) % activeImages.length);
                          }}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md border border-white/15 text-white inline-flex items-center justify-center transition-colors"
                        >
                          <FiChevronRight className="w-5 h-5" />
                        </button>
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md font-mono text-[11px] bg-black/65 backdrop-blur-md text-white border border-white/15">
                          {stageImageIdx + 1} / {activeImages.length}
                        </span>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Project Executive Details & Actions */}
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
                        {activeProject.category}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mt-0.5">
                        {activeProject.title}
                      </h3>
                    </div>

                    {getCaseStudySlug(activeProject.title) && (
                      <Link
                        href={`/work/${getCaseStudySlug(activeProject.title)}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] hover:brightness-110 transition-all"
                      >
                        <FiFileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Read Case Study</span>
                      </Link>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                    {getCleanSummary(activeProject.description)}
                  </p>

                  {/* Complete Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {(activeProject.technologies || []).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Primary & Secondary Action Bar */}
                  <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-2.5">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary px-5 py-2.5 text-xs"
                      >
                        <span>Visit Live Site</span>
                        <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-4 py-2.5 text-xs"
                      >
                        <FiGithub className="w-4 h-4" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setModalProject(activeProject)}
                      className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors py-2"
                    >
                      <span>Full Specs &amp; Gallery</span>
                      <FiMaximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Editorial Bridge to Case Studies & GitHub */}
        <div className="mt-14 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <span>Explore Deep Engineering Case Studies</span>
            <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <a
            href="https://github.com/zahidhasantonmoy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Browse all repositories on GitHub</span>
            <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <AnimatePresence>
          {modalProject && (
            <ProjectModal
              project={modalProject}
              isOpen={!!modalProject}
              onClose={() => setModalProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
