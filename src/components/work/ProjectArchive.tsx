"use client";

import React, { useState } from "react";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import ProjectModal from "@/components/ProjectModal";
import type { PortfolioProject } from "@/components/SelectedWork";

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

function normalizeKey(title: string) {
  return (title || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

const ARCHIVE_SUMMARIES: Record<string, string> = {
  flexpath:
    "Mobile-first gig economy platform for Bangladesh with NID verification and realtime chat.",
  goldpricepredictor:
    "ML forecasting app comparing 15+ regression models with interactive live predictions.",
  halarnati:
    "Lightweight file and text sharing web app with optional password protection.",
  offenseorbit:
    "Citizen and law enforcement crime reporting and management platform.",
  smartdrainagesystem:
    "ESP32 IoT urban flood monitor with Firebase realtime alerts and Android app.",
  curiouscartbd:
    "Full-stack Next.js e-commerce platform with dynamic variants, cart, and wishlist.",
  jerseyvault:
    "Full-stack e-commerce store with auth, order tracking, inventory checks & reviews.",
  vortexshield:
    "AES-GCM & Argon2id file encryption suite for desktop (Python) and web (React).",
  localdroppro:
    "Encrypted peer-to-peer WebRTC file transfer and chat PWA with zero intermediary servers.",
};

function getShortDesc(title: string, description: string) {
  const key = normalizeKey(title);
  if (ARCHIVE_SUMMARIES[key]) return ARCHIVE_SUMMARIES[key];
  const clean =
    (description || "")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length > 25 && !/project description$/i.test(l)) ||
    description ||
    "";
  return clean.length > 110 ? `${clean.slice(0, 108).trim()}…` : clean;
}

export default function ProjectArchive({
  projects,
  lang = "en",
}: {
  projects: PortfolioProject[];
  lang?: "en" | "bn";
}) {
  const isBn = lang === "bn";
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category || "Software"))),
  ];

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => (p.category || "Software") === activeCategory);

  return (
    <section className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
            {isBn ? "সম্পূর্ণ প্রজেক্ট আর্কাইভ" : "Complete Archive"}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {isBn
              ? `সকল প্রজেক্ট (${projects.length})`
              : `All shipped projects (${projects.length})`}
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--accent-primary)] text-[var(--accent-contrast)] border-[var(--accent-primary)]"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat === "All" && isBn ? "সবগুলো" : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => {
          const key = normalizeKey(project.title);
          const coverSrc =
            OPTIMIZED_COVERS[key] ||
            encodeURI(project.images?.[0] || "/images/og-image.jpg");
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
                  width={480}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col flex-1 p-5 gap-3">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-medium">
                    {project.category || "Software"}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {getShortDesc(project.title, project.description)}
                  </p>
                </div>

                <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {tags.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-2.5 text-xs font-semibold flex-shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code`}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        <CodeBracketIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
