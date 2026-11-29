"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

  const rawCategories = Array.from(new Set(projects.map((project) => project.category || 'General')));
  const categories = ['All', ...rawCategories];

  const getCategoryCount = (cat: string) => {
    if (cat === 'All') return projects.length;
    return projects.filter((p) => (p.category || 'General') === cat).length;
  };

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((project) => (project.category || 'General') === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="section-eyebrow mb-4">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Full-stack web apps, mobile platforms, machine learning tools, and security utilities built from concept to production.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-10">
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
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 inline-flex items-center gap-2 border focus-ring ${
                  isSelected
                    ? 'text-white border-transparent shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--border)] bg-[var(--bg-base)] hover:border-[var(--border-strong)]'
                }`}
                style={
                  isSelected
                    ? { background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))' }
                    : undefined
                }
              >
                <span>{category}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-mono ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Filter Banner */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex justify-center mb-8 overflow-hidden"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <span>Highlighting projects using: <strong>{selectedSkill}</strong></span>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="underline hover:no-underline text-xs"
                >
                  Clear
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isDimmed = selectedSkill
              ? !project.technologies?.some((t) => t.toLowerCase() === selectedSkill.toLowerCase())
              : false;

            return (
              <motion.div
                key={project.id}
                layout
                animate={{
                  opacity: isDimmed ? 0.3 : 1,
                  scale: isDimmed ? 0.97 : 1,
                }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <ProjectCard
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
        </motion.div>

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
