"use client";

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { useFilter } from '@/context/FilterContext';
import { useAudio } from '@/hooks/useAudio';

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
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { playClick } = useAudio();

  const rawCategories = Array.from(new Set(projects.map((p) => p.category || 'General')));
  const categories = ['All', ...rawCategories];

  const getCategoryCount = (cat: string) =>
    cat === 'All' ? projects.length : projects.filter((p) => (p.category || 'General') === cat).length;

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => (p.category || 'General') === selectedCategory);

  const hasFeaturedSpread = selectedCategory === 'All' && !selectedSkill && filteredProjects.length > 0;
  const leadProject = hasFeaturedSpread ? filteredProjects[0] : null;
  const restProjects = hasFeaturedSpread ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header + Inline Category Filter Rail */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-12">
          <div className="max-w-xl">
            <span className="section-eyebrow mb-3">01 / Selected Work</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Shipped systems &amp; products
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors focus-ring ${
                    isSelected
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]'
                  }`}
                >
                  {category}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Banner */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-mono border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <span>
                  FILTERING BY STACK: <strong>{selectedSkill}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="underline hover:no-underline"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lead Featured Project — Full-Width 12-Col Editorial Spread */}
        {leadProject && (
          <div className="mb-14 pb-14 border-b border-[var(--border)]">
            <ProjectCard
              index={0}
              featured
              category={leadProject.category}
              title={leadProject.title}
              description={leadProject.description}
              images={leadProject.images}
              technologies={leadProject.technologies || []}
              liveUrl={leadProject.liveUrl}
              githubUrl={leadProject.githubUrl}
              onClick={() => {
                playClick();
                setSelectedProject(leadProject);
              }}
            />
          </div>
        )}

        {/* Secondary Editorial 2-Column Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {restProjects.map((project, idx) => {
            const isDimmed = selectedSkill
              ? !project.technologies?.some((t) => t.toLowerCase() === selectedSkill.toLowerCase())
              : false;

            return (
              <motion.div
                key={project.id}
                animate={{ opacity: isDimmed ? 0.25 : 1 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard
                  index={hasFeaturedSpread ? idx + 1 : idx}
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
              </motion.div>
            );
          })}
        </div>

        {/* Link to Architectural Case Studies */}
        <div className="mt-14 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Want to read deep architectural breakdowns, trade-offs, and post-mortems?
          </p>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap"
          >
            <span>Explore Engineering Case Studies</span>
            <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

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
