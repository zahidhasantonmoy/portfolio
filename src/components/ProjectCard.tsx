'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowUpRight, FiGithub, FiFileText } from 'react-icons/fi';

const CASE_STUDY_MAP: Record<string, string> = {
  jerseyvault: 'jerseyvault',
};

interface ProjectCardProps {
  index?: number;
  featured?: boolean;
  category?: string;
  title: string;
  description: string;
  images: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  onClick: () => void;
}

const ProjectCard = ({
  index = 0,
  featured = false,
  category,
  title,
  description,
  images,
  technologies,
  liveUrl,
  githubUrl,
  onClick,
}: ProjectCardProps) => {
  const normalizedKey = title.toLowerCase().replace(/[^a-z0-9]/g, '');
  const caseStudySlug = CASE_STUDY_MAP[normalizedKey];
  const indexLabel = String(index + 1).padStart(2, '0');

  if (featured) {
    return (
      <article
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center cursor-pointer focus-ring rounded-2xl"
      >
        {/* Visual Showcase */}
        <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-base)]">
          {images?.[0] ? (
            <Image
              src={images[0]}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-sm text-[var(--text-muted)]">
              {title}
            </div>
          )}
        </div>

        {/* Editorial Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent-primary)] font-semibold">{indexLabel} / FEATURED</span>
            {category && (
              <>
                <span>&middot;</span>
                <span className="uppercase">{category}</span>
              </>
            )}
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {title}
          </h3>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed line-clamp-4">
            {description}
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-[var(--text-muted)]">
            {technologies.slice(0, 6).map((tech) => (
              <span key={tech}>#{tech}</span>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="btn-primary px-4 py-2.5 text-xs"
              >
                <span>Live Preview</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {caseStudySlug && (
              <Link
                href={`/work/${caseStudySlug}`}
                onClick={(e) => e.stopPropagation()}
                className="btn-ghost px-4 py-2.5 text-xs"
              >
                <FiFileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Case Study</span>
              </Link>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-2 py-2 transition-colors"
              >
                <FiGithub className="w-4 h-4" aria-hidden="true" />
                <span>Source</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="group flex flex-col cursor-pointer focus-ring rounded-xl"
    >
      {/* Borderless Editorial Media Frame */}
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-base)] mb-4">
        {images?.[0] ? (
          <Image
            src={images[0]}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">
            {title}
          </div>
        )}
      </div>

      {/* Meta Index Line */}
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)] mb-2">
        <span>
          {indexLabel} {category ? `/ ${category.toUpperCase()}` : ''}
        </span>
        <span className="text-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity">
          Inspect &rarr;
        </span>
      </div>

      {/* Title & Copy */}
      <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors mb-2">
        {title}
      </h3>
      <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
        {description}
      </p>

      {/* Bottom Hairline Stack + Links */}
      <div className="mt-auto pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[var(--text-muted)]">
          {technologies.slice(0, 3).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {technologies.length > 3 && <span>+{technologies.length - 3}</span>}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium">
          {caseStudySlug && (
            <Link
              href={`/work/${caseStudySlug}`}
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--accent-secondary)] hover:underline"
            >
              Case Study
            </Link>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Code
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-0.5 text-[var(--accent-primary)] font-semibold hover:underline"
            >
              <span>Live</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
