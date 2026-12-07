"use client";

import React from "react";
import Link from "next/link";
import { ArrowRightIcon, XMarkIcon } from "@heroicons/react/24/outline";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { useFilter } from "@/context/FilterContext";
import { useAudio } from "@/hooks/useAudio";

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
  publishedCaseStudySlugs?: string[];
}

const Projects = ({ projects, publishedCaseStudySlugs }: ProjectsProps) => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { playClick } = useAudio();

  const rawCategories = Array.from(
    new Set(projects.map((project) => project.category || "General"))
  );
  const categories = ["All", ...rawCategories];

  const getCategoryCount = (cat: string) => {
    if (cat === "All") return projects.length;
    return projects.filter((p) => (p.category || "General") === cat).length;
  };

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => (project.category || "General") === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-[var(--bg-base)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="ocean-pill mb-3">02 · Selected Work</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Shipped systems across web, mobile &amp; AI.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors self-start md:self-auto"
          >
            <span>Explore Full Case Studies</span>
            <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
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
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 focus-ring ${isSelected
                    ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520] shadow-ocean-sm"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                  }`}
              >
                <span>{category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md font-mono text-[11px] ${isSelected
                      ? "bg-white/20 text-white dark:bg-[#03045E]/20 dark:text-[#020520]"
                      : "bg-[var(--bg-surface-soft)] text-[var(--text-muted)]"
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Skill Filter Pill */}
        {selectedSkill && (
          <div className="mb-8 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#CAF0F8] text-[#03045E] border border-[#90E0EF] dark:bg-[#0077B6]/30 dark:text-[#CAF0F8] dark:border-[#00B4D8]/40">
              <span>Highlighting projects using: {selectedSkill}</span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Clear skill filter"
                className="p-0.5 rounded-full hover:bg-[#03045E]/10 dark:hover:bg-white/10"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </span>
          </div>
        )}

        {/* Responsive 3-Column Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isDimmed = selectedSkill
              ? !project.technologies?.some(
                (t) => t.toLowerCase() === selectedSkill.toLowerCase()
              )
              : false;

            return (
              <div
                key={project.id}
                className={`transition-all duration-300 ${isDimmed ? "opacity-35 scale-[0.98] grayscale" : "opacity-100"
                  }`}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  images={project.images}
                  technologies={project.technologies || []}
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  category={project.category}
                  publishedCaseStudySlugs={publishedCaseStudySlugs}
                  onClick={() => {
                    playClick();
                    setSelectedProject(project);
                  }}
                />
              </div>
            );
          })}
        </div>

        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};

export default Projects;
