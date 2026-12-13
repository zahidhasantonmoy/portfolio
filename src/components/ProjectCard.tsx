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
      className="rounded-[1.75rem] bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer group focus-ring"
    >
      {/* Clean Matte-Framed Visual Cover */}
      <div className="p-2 pb-0">
        <div className="relative aspect-[16/10] w-full rounded-[1.25rem] overflow-hidden bg-[#111827]">
          <img
            src={coverSrc}
            alt={`${title} project preview`}
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0E14]/85 via-[#0C0E14]/15 to-transparent" />

          {category && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-medium bg-[#0C0E14]/75 text-[#FAF9F6] border border-white/15 backdrop-blur-md">
              {category}
            </span>
          )}

          <div className="absolute bottom-3 left-3.5 right-3.5">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
              {title}
            </h3>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-4">
          {description}
        </p>

        {/* Warm Stone Tech Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[var(--bg-surface-soft)] text-[var(--text-secondary)] border border-[var(--border)]"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface-soft)]">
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] hover:opacity-95 transition-opacity"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[var(--bg-surface-soft)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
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
