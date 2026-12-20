"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import ProjectModal from "./ProjectModal";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  images: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
  technologies?: string[];
}

const OPTIMIZED_COVERS: Record<string, string> = {
  flexpath: "/images/optimized/projects/flexpath.webp",
  goldpricepredictor: "/images/optimized/projects/gold-price-predictor.webp",
  halarnati: "/images/optimized/projects/halarnati.webp",
  offenseorbit: "/images/optimized/projects/offenseorbit.webp",
  smartdrainagesystem: "/images/optimized/projects/smart-drainage-system.webp",
  curiouscartbd: "/images/optimized/projects/curious-cart-bd.webp",
  jerseyvault: "/images/optimized/projects/jerseyvault.webp",
  vortexshield: "/images/optimized/projects/vortex-shield.webp",
  localdroppro: "/images/optimized/projects/localdrop-pro.webp",
};

const OUTCOME_SUMMARIES: Record<string, string> = {
  flexpath:
    "Mobile-first gig economy platform for Bangladesh with NID verification and realtime chat.",
  goldpricepredictor:
    "ML forecasting app comparing 15+ regression models with interactive live predictions.",
  jerseyvault:
    "Full-stack e-commerce store with authentication, order tracking, inventory checks & reviews.",
  localdroppro:
    "Encrypted peer-to-peer WebRTC file transfer and chat PWA with zero intermediary servers.",
};

const SLUG_CANDIDATES: Record<string, string> = {
  jerseyvault: "jerseyvault",
  flexpath: "flexpath",
  goldpricepredictor: "gold-price-predictor",
  curiouscartbd: "curious-cart-bd",
  localdroppro: "localdrop-pro",
  vortexshield: "vortex-shield",
};

const FLAGSHIP_KEYS = [
  "flexpath",
  "goldpricepredictor",
  "jerseyvault",
  "localdroppro",
];

function normalizeKey(title: string) {
  return (title || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getShortSummary(project: PortfolioProject) {
  const key = normalizeKey(project.title);
  if (OUTCOME_SUMMARIES[key]) return OUTCOME_SUMMARIES[key];
  const clean = (project.description || "").split("\n").find((l) => l.trim().length > 20) || project.description;
  return clean.length > 115 ? `${clean.slice(0, 112).trim()}…` : clean;
}

interface SelectedWorkProps {
  projects: PortfolioProject[];
  publishedCaseStudySlugs?: string[];
}

export default function SelectedWork({
  projects,
  publishedCaseStudySlugs = ["jerseyvault"],
}: SelectedWorkProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const flagship = FLAGSHIP_KEYS.map((key) =>
    projects.find((p) => normalizeKey(p.title) === key)
  ).filter((p): p is PortfolioProject => Boolean(p));

  const displayProjects =
    flagship.length === 4 ? flagship : projects.slice(0, 4);

  const totalCount = projects.length;

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-[var(--bg-surface-soft)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured builds across{" "}
              <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                web, mobile &amp; AI.
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors w-fit group"
          >
            <span>View all {totalCount} projects</span>
            <ArrowRightIcon
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 2×2 Flagship Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayProjects.map((project) => {
            const key = normalizeKey(project.title);
            const coverSrc =
              OPTIMIZED_COVERS[key] ||
              encodeURI(project.images?.[0] || "/images/og-image.jpg");
            const candidateSlug = SLUG_CANDIDATES[key];
            const caseStudySlug =
              candidateSlug && publishedCaseStudySlugs.includes(candidateSlug)
                ? candidateSlug
                : undefined;
            const tags = (project.technologies || []).slice(0, 3);

            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] overflow-hidden transition-colors cursor-pointer focus-ring"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-surface-soft)] border-b border-[var(--border)]">
                  <img
                    src={coverSrc}
                    alt={`${project.title} preview`}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-medium">
                      {project.category || "Software"}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {getShortSummary(project)}
                    </p>
                  </div>

                  <div className="mt-auto pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {tags.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-3 text-xs font-semibold"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {caseStudySlug && (
                        <Link
                          href={`/work/${caseStudySlug}`}
                          className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
                        >
                          <DocumentTextIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Case Study</span>
                        </Link>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                        >
                          <span>Live</span>
                          <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                        >
                          <CodeBracketIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Archive Link */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/work"
            className="btn-ghost rounded-full text-sm px-6 py-2.5"
          >
            <span>View all {totalCount} projects &amp; case studies</span>
            <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ProjectModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
