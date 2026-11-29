'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiExternalLink, FiGithub, FiFileText } from 'react-icons/fi';

const CASE_STUDY_MAP: Record<string, string> = {
  jerseyvault: 'jerseyvault',
};

interface ProjectCardProps {
  title: string;
  description: string;
  images: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  onClick: () => void;
}

const ProjectCard = ({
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
      className="group h-full flex flex-col rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-base)] hover:border-[var(--accent-primary)]/50 hover:-translate-y-1 transition-all duration-300 shadow-card cursor-pointer focus-ring"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-elevated)]">
        {images && images[0] ? (
          <Image
            src={images[0]}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-mono text-[var(--text-muted)]">
            {title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
          <h3 className="text-lg font-bold text-white tracking-tight drop-shadow-sm line-clamp-1">
            {title}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed mb-4">
          {description}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/15"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
              +{technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action Footer */}
        <div className="mt-auto pt-3.5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
          {caseStudySlug ? (
            <Link
              href={`/work/${caseStudySlug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--accent-primary)] bg-[var(--accent-soft)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
            >
              <FiFileText className="w-3.5 h-3.5" aria-hidden="true" />
              Case Study
            </Link>
          ) : (
            <span className="text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors">
              View details &rarr;
            </span>
          )}

          <div className="flex items-center gap-2 ml-auto">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
                Code
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${title} live demo`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))' }}
              >
                <span>Live</span>
                <FiExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
