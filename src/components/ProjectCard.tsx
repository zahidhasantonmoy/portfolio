"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  DocumentMagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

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

const SLUG_CANDIDATES: Record<string, string> = {
  jerseyvault: "jerseyvault",
  flexpath: "flexpath",
  goldpricepredictor: "gold-price-predictor",
  curiouscartbd: "curious-cart-bd",
  localdroppro: "localdrop-pro",
  vortexshield: "vortex-shield",
};

interface ProjectCardProps {
  title: string;
  description: string;
  images: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  category?: string;
  publishedCaseStudySlugs?: string[];
  onClick: () => void;
}

const ProjectCard = ({
  title,
  description,
  images,
  technologies,
  liveUrl,
  githubUrl,
  category,
  publishedCaseStudySlugs = ["jerseyvault"],
  onClick,
}: ProjectCardProps) => {
  const normalizedKey = title.toLowerCase().replace(/[^a-z0-9]/g, "");
  const candidateSlug = SLUG_CANDIDATES[normalizedKey];
  // Strictly emit /work/<slug> only when that slug is actually published (zero 404 internal links)
  const caseStudySlug =
    candidateSlug && publishedCaseStudySlugs.includes(candidateSlug)
      ? candidateSlug
      : undefined;

  const rawCover = images?.[0] || "/images/og-image.jpg";
  const coverSrc = OPTIMIZED_COVERS[normalizedKey] || encodeURI(rawCover);

  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="ocean-card rounded-3xl overflow-hidden flex flex-col h-full cursor-pointer group focus-ring"
    >
      {/* Optimized WebP Visual Stage with explicit aspect dimensions */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#03045E]/10 dark:bg-[#020520]">
        <img
          src={coverSrc}
          alt={`${title} project preview`}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/85 via-[#03045E]/15 to-transparent" />

        {category && (
          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#03045E]/80 text-[#CAF0F8] border border-[#90E0EF]/35 backdrop-blur-md">
            {category}
          </span>
        )}

        <div className="absolute bottom-3.5 left-4 right-4">
          <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
            {title}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-4">
          {description}
        </p>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-[#CAF0F8]/70 text-[#03045E] border border-[#90E0EF]/80 dark:bg-[#0077B6]/25 dark:text-[#CAF0F8] dark:border-[#00B4D8]/30"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface-soft)]">
              +{technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Footer */}
        <div className="mt-auto pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#0077B6] text-white hover:bg-[#03045E] dark:bg-[#00B4D8] dark:text-[#020520] dark:hover:bg-[#90E0EF] transition-colors"
              >
                <span>Live</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-surface-soft)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <CodeBracketIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
          </div>

          {caseStudySlug && (
            <Link
              href={`/work/${caseStudySlug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
            >
              <DocumentMagnifyingGlassIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Case Study</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
