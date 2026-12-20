"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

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

const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const images = project?.images?.length ? project.images.slice(0, 10) : ["/images/og-image.jpg"];
  const totalImages = images.length;

  useEffect(() => {
    setActiveImgIndex(0);
  }, [project?.id]);

  const handlePrev = useCallback(() => {
    if (totalImages <= 1) return;
    setActiveImgIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const handleNext = useCallback(() => {
    if (totalImages <= 1) return;
    setActiveImgIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  const safeIndex = Math.min(activeImgIndex, Math.max(0, totalImages - 1));
  const activeSrc = encodeURI(images[safeIndex] || images[0]);
  const counterLabel = `${String(safeIndex + 1).padStart(2, "0")} / ${String(totalImages).padStart(2, "0")}`;

  return (
    <AnimatePresence>
      {project && isOpen && (
        <motion.div
          key="project-modal-backdrop"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: SILK_EASE }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#111827]/75 dark:bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-card"
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: SILK_EASE }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-[0_32px_90px_-24px_rgba(12,14,20,0.55)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0C0E14]/80 border border-white/15 text-[#FAF9F6] hover:bg-[#0077B6] hover:border-[#38BDF8] inline-flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <FaTimes size={15} aria-hidden="true" />
            </button>

            {/* Active Image Showcase */}
            <div className="relative w-full h-56 sm:h-72 md:h-96 bg-[#0C0E14] overflow-hidden select-none">
              <img
                src={activeSrc}
                alt={`${project.title} screenshot ${safeIndex + 1}`}
                className="w-full h-full object-contain bg-[#0C0E14]"
              />

              {/* Subtle bottom vignette for legibility */}
              <div
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0C0E14] via-[#0C0E14]/70 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Image Counter Badge */}
              {totalImages > 1 && (
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-[#0C0E14]/80 border border-white/15 backdrop-blur-md font-mono text-[11px] font-medium tracking-[0.14em] text-[#FAF9F6]">
                  {counterLabel}
                </div>
              )}

              {/* Prev / Next Gallery Controls */}
              {totalImages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0C0E14]/75 border border-white/15 text-[#FAF9F6] hover:bg-[#0077B6] hover:border-[#38BDF8] inline-flex items-center justify-center transition-colors backdrop-blur-md"
                  >
                    <FaChevronLeft size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0C0E14]/75 border border-white/15 text-[#FAF9F6] hover:bg-[#0077B6] hover:border-[#38BDF8] inline-flex items-center justify-center transition-colors backdrop-blur-md"
                  >
                    <FaChevronRight size={13} aria-hidden="true" />
                  </button>
                </>
              )}

              {/* Title & Category Overlay */}
              <div className="absolute bottom-5 left-5 sm:left-8 right-12 text-[#FAF9F6]">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] font-semibold bg-[#0077B6] text-[#FAF9F6] border border-[#38BDF8]/40 mb-2">
                  {project.category}
                </span>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Multi-image thumbnail strip */}
              {totalImages > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveImgIndex(idx)}
                      aria-label={`View screenshot ${idx + 1} of ${totalImages}`}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${idx === safeIndex
                          ? "border-[#0077B6] dark:border-[#38BDF8] ring-2 ring-[#0077B6]/25 dark:ring-[#38BDF8]/25 opacity-100"
                          : "border-[var(--border)] opacity-65 hover:opacity-100"
                        }`}
                    >
                      <img
                        src={encodeURI(img)}
                        alt={`${project.title} preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0077B6] dark:text-[#38BDF8] font-semibold mb-2">
                  Project Overview
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">
                  {project.description}
                </p>
              </div>

              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0077B6] dark:text-[#38BDF8] font-semibold mb-3">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-[var(--bg-surface-soft)] text-[var(--text-primary)] border border-[var(--border)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-[var(--border)]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#111827] via-[#0077B6] to-[#0096C7] dark:from-[#0077B6] dark:to-[#38BDF8] dark:text-[#0C0E14] shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <FaExternalLinkAlt size={13} aria-hidden="true" />
                    <span>Launch Live Demo</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[#0077B6] dark:hover:border-[#38BDF8] transition-colors"
                  >
                    <FaGithub size={15} aria-hidden="true" />
                    <span>Inspect Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
