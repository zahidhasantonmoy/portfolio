'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiX, FiGithub, FiArrowUpRight, FiFileText, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

function getSafeImageUrl(src?: string): string {
  if (!src) return '';
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
  return encodeURI(src);
}

const CASE_STUDY_MAP: Record<string, string> = {
  jerseyvault: 'jerseyvault',
};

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

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!project || !isOpen) return null;

  const images = project.images?.length ? project.images : [];
  const activeImg = images[activeImageIdx] || images[0];
  const caseStudySlug = CASE_STUDY_MAP[project.title.toLowerCase().replace(/[^a-z0-9]/g, '')];

  const prevImage = () => {
    if (images.length < 2) return;
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    if (images.length < 2) return;
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] shadow-2xl relative"
        style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div
          className="sticky top-0 z-20 px-5 sm:px-7 py-4 border-b border-[var(--border)] flex items-center justify-between gap-4 backdrop-blur-xl"
          style={{ background: 'var(--glass-bg)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
              {project.category}
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] truncate">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] inline-flex items-center justify-center transition-colors flex-shrink-0"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Cinema Gallery */}
        {activeImg && (
          <div className="p-5 sm:p-7 pb-0 space-y-3">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-black/90">
              <img
                src={getSafeImageUrl(activeImg)}
                alt={`${project.title} screenshot ${activeImageIdx + 1}`}
                loading="eager"
                decoding="async"
                className="w-full h-full object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 inline-flex items-center justify-center transition-colors"
                  >
                    <FiChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 inline-flex items-center justify-center transition-colors"
                  >
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md font-mono text-[11px] bg-black/65 text-white border border-white/15">
                    {activeImageIdx + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {/* Thumbnail Strip for multi-image projects */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.slice(0, 10).map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className={`relative w-16 h-11 rounded-lg overflow-hidden border flex-shrink-0 transition-all ${
                      i === activeImageIdx
                        ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40'
                        : 'border-[var(--border)] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={getSafeImageUrl(img)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Action Links Bar */}
          <div className="flex flex-wrap items-center gap-3 pb-6 border-b border-[var(--border)]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-2.5 text-xs"
              >
                <span>Open Live Demo</span>
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-2.5 text-xs"
              >
                <FiGithub className="w-4 h-4" aria-hidden="true" />
                <span>View Source Code</span>
              </a>
            )}
            {caseStudySlug && (
              <Link
                href={`/work/${caseStudySlug}`}
                className="btn-ghost px-4 py-2.5 text-xs"
              >
                <FiFileText className="w-4 h-4" aria-hidden="true" />
                <span>Read Full Case Study</span>
              </Link>
            )}
          </div>

          {/* Tech Stack */}
          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg font-mono text-xs bg-[var(--bg-base)] text-[var(--text-primary)] border border-[var(--border)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
              Architecture &amp; Overview
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap break-words">
              {project.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
