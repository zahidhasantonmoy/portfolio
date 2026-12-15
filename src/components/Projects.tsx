"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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

const SILK_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_PILL = { type: "spring", stiffness: 420, damping: 32 } as const;

const Projects = ({ projects, publishedCaseStudySlugs }: ProjectsProps) => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const { selectedSkill, setSelectedSkill } = useFilter();
  const { playClick, playHover } = useAudio();
  const prefersReduced = useReducedMotion();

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
        {/* Editorial Chapter Header Row with Ghost Serif Numeral */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: SILK_EASE }}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
          >
            02
          </span>
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
                02 · Selected Work
              </span>
              <span className="h-[1px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)]">
              Shipped systems across{" "}
              <span className="font-serif italic font-normal text-[2.25rem] sm:text-[2.85rem] lg:text-[3.1rem] text-[var(--accent-primary)]">
                web, mobile &amp; AI.
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            onMouseEnter={() => playHover()}
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] shadow-editorial-sm transition-colors self-start md:self-auto"
          >
            <span>Explore Full Case Studies</span>
            <ArrowRightIcon
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* Spring Category Filter Pill Rail */}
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
                onMouseEnter={() => playHover()}
                className={`relative inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-[13px] transition-colors focus-ring cursor-pointer ${
                  isSelected
                    ? "font-semibold text-[#FAF9F6] dark:text-[#0C0E14]"
                    : "font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectCategoryPill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8] shadow-editorial-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 px-1.5 py-0.5 rounded-full font-mono text-[10px] ${
                    isSelected
                      ? "bg-white/20 text-[#FAF9F6] dark:bg-black/20 dark:text-[#0C0E14]"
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
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[var(--bg-tint)] text-[var(--text-primary)] border border-[var(--accent-primary)]">
              <span>Highlighting builds using: {selectedSkill}</span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Clear skill filter"
                className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </span>
          </div>
        )}

        {/* Asymmetric Editorial Bento Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isDimmed = selectedSkill
              ? !project.technologies?.some(
                  (t) => t.toLowerCase() === selectedSkill.toLowerCase()
                )
              : false;
            const isFeatured = selectedCategory === "All" && idx === 0 && !selectedSkill;

            return (
              <motion.div
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : Math.min(idx % 3, 2) * 0.07,
                  ease: SILK_EASE,
                }}
                className={`transition-all duration-300 ${
                  isFeatured ? "sm:col-span-2 lg:col-span-2" : ""
                } ${
                  isDimmed ? "opacity-35 scale-[0.98] grayscale" : "opacity-100"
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
                  featured={isFeatured}
                  onClick={() => {
                    playClick();
                    setSelectedProject(project);
                  }}
                />
              </motion.div>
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
