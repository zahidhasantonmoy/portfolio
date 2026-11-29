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
      className="group h-full flex flex-col rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)]/55 transition-all duration-300 shadow-card cursor-pointer focus-ring"
    >
      {/* Visual Preview Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-elevated)]">
        {images?.[0] ? (
          <Image
            src={images[0]}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-600 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">
            {title}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Top-left index + category pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-black/60 backdrop-blur-md text-emerald-300 border border-white/15">
            {indexLabel}
          </span>
          {category && (
            <span className="px-2 py-0.5 rounded-md font-mono text-[10px] uppercase tracking-wider bg-black/50 backdrop-blur-md text-white/90 border border-white/15">
              {category}
            </span>
          )}
        </div>

        {/* Floating Quick Actions on Top-Right */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${title} GitHub`}
              className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/85 backdrop-blur-md border border-white/15 text-white inline-flex items-center justify-center transition-colors"
            >
              <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${title} Live Demo`}
              className="w-8 h-8 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-[#05231a] inline-flex items-center justify-center transition-colors shadow-sm"
            >
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors mb-2 line-clamp-1">
          {title}
        </h3>

        <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
          {description}
        </p>

        {/* Tech Strip */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded font-mono text-[10.5px] bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border)]"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 3 && (
            <span className="px-2 py-0.5 rounded font-mono text-[10.5px] text-[var(--text-muted)]">
              +{technologies.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
          {caseStudySlug ? (
            <Link
              href={`/work/${caseStudySlug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-mono font-semibold text-[var(--accent-secondary)] hover:underline"
            >
              <FiFileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Case Study</span>
            </Link>
          ) : (
            <span className="font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors">
              Open Specs &rarr;
            </span>
          )}

          {images?.length > 1 && (
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {images.length} shots
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
