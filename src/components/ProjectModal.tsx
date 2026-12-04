"use client";

import React, { useState, useEffect } from "react";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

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
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    setActiveImgIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!project || !isOpen) return null;

  const images = project.images?.length ? project.images : ["/images/og-image.jpg"];
  const activeSrc = encodeURI(images[activeImgIndex] || images[0]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#03045E]/70 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-ocean-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#03045E]/80 text-white hover:bg-[#00B4D8] hover:text-[#03045E] inline-flex items-center justify-center transition-colors"
        >
          <FaTimes size={16} />
        </button>

        {/* Active Image Showcase */}
        <div className="relative w-full h-56 sm:h-72 md:h-96 bg-[#03045E] overflow-hidden">
          <img
            src={activeSrc}
            alt={project.title}
            className="w-full h-full object-contain bg-[#020520]"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03045E] to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-5 sm:left-8 right-12 text-white">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#00B4D8] text-[#03045E] mb-2">
              {project.category}
            </span>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight"
            >
              {project.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Multi-image thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-2">
              {images.slice(0, 10).map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    idx === activeImgIndex
                      ? "border-[#00B4D8] ring-2 ring-[#00B4D8]/30"
                      : "border-[var(--border)] opacity-70 hover:opacity-100"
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
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">
              Project Overview
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">
              {project.description}
            </p>
          </div>

          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-3">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-[#CAF0F8]/70 text-[#03045E] border border-[#90E0EF] dark:bg-[#0077B6]/25 dark:text-[#CAF0F8] dark:border-[#00B4D8]/35"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[var(--border)]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 text-sm"
              >
                <FaExternalLinkAlt size={14} />
                <span>Launch Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex-1 text-sm"
              >
                <FaGithub size={16} />
                <span>Inspect Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
