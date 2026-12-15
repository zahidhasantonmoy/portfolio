"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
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
  featured?: boolean;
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
  featured = false,
  onClick,
}: ProjectCardProps) => {
  const prefersReduced = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [coverHovered, setCoverHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pillX = useSpring(rawX, { stiffness: 360, damping: 28 });
  const pillY = useSpring(rawY, { stiffness: 360, damping: 28 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const normalizedKey = title.toLowerCase().replace(/[^a-z0-9]/g, "");
  const candidateSlug = SLUG_CANDIDATES[normalizedKey];
  const caseStudySlug =
    candidateSlug && publishedCaseStudySlugs.includes(candidateSlug)
      ? candidateSlug
      : undefined;

  const rawCover = images?.[0] || "/images/og-image.jpg";
  const coverSrc = OPTIMIZED_COVERS[normalizedKey] || encodeURI(rawCover);

  const handleCoverMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left - 36);
    rawY.set(e.clientY - rect.top - 16);
  };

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
      className={`rounded-[1.75rem] bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full cursor-pointer group focus-ring ${
        featured ? "grid grid-cols-1 md:grid-cols-12" : "flex flex-col"
      }`}
    >
      {/* Clean Matte-Framed Visual Cover with Floating "View ↗" Cursor Pill */}
      <div className={featured ? "md:col-span-7 p-2.5 md:pr-0 flex" : "p-2 pb-0"}>
        <div
          onPointerEnter={() => setCoverHovered(true)}
          onPointerMove={handleCoverMove}
          onPointerLeave={() => setCoverHovered(false)}
          className={`relative w-full rounded-[1.25rem] overflow-hidden bg-[#111827] ${
            featured ? "aspect-[16/10] md:aspect-auto md:min-h-[300px]" : "aspect-[16/10]"
          }`}
        >
          <img
            src={coverSrc}
            alt={`${title} project preview`}
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0E14]/85 via-[#0C0E14]/15 to-transparent pointer-events-none" />

          {/* Floating Editorial "View ↗" Cursor Pill (Desktop fine pointer only) */}
          {isFinePointer && !prefersReduced && (
            <motion.span
              aria-hidden="true"
              style={{ x: pillX, y: pillY }}
              animate={{
                opacity: coverHovered ? 1 : 0,
                scale: coverHovered ? 1 : 0.85,
              }}
              transition={{ duration: 0.16 }}
              className="pointer-events-none absolute top-0 left-0 z-30 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#111827]/90 dark:bg-[#FAF9F6]/95 text-[#FAF9F6] dark:text-[#0C0E14] font-mono text-[11px] font-semibold tracking-wide shadow-lg backdrop-blur-md"
            >
              <span>View</span>
              <span>↗</span>
            </motion.span>
          )}

          {category && (
            <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-medium bg-[#0C0E14]/75 text-[#FAF9F6] border border-white/15 backdrop-blur-md">
              {category}
            </span>
          )}

          {!featured && (
            <div className="absolute bottom-3 left-3.5 right-3.5 z-20">
              <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                {title}
              </h3>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-col flex-1 ${
          featured ? "md:col-span-5 p-6 sm:p-7 justify-between" : "p-5 sm:p-6"
        }`}
      >
        <div>
          {featured && (
            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                Flagship Build
              </span>
              <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-[var(--text-primary)] leading-tight group-hover:text-[var(--accent-primary)] transition-colors">
                {title}
              </h3>
            </div>
          )}

          <p
            className={`text-sm text-[var(--text-secondary)] leading-relaxed mb-4 ${
              featured ? "line-clamp-4" : "line-clamp-3"
            }`}
          >
            {description}
          </p>

          {/* Warm Stone Tech Chips */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {technologies.slice(0, featured ? 5 : 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[var(--bg-surface-soft)] text-[var(--text-secondary)] border border-[var(--border)]"
              >
                {tech}
              </span>
            ))}
            {technologies.length > (featured ? 5 : 4) && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface-soft)]">
                +{technologies.length - (featured ? 5 : 4)}
              </span>
            )}
          </div>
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
