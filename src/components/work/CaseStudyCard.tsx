import React from "react";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from "react-icons/fa";
import type { CaseStudy } from "@/types/case-study";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  lang: "en" | "bn";
  horizontal?: boolean;
}

export default function CaseStudyCard({ caseStudy, lang, horizontal = false }: CaseStudyCardProps) {
  const isBn = lang === "bn";
  const tagline = isBn ? caseStudy.tagline_bn : caseStudy.tagline_en;
  const detailHref = isBn ? `/bn/work/${caseStudy.slug}` : `/work/${caseStudy.slug}`;

  const categoryLabels: Record<string, { en: string; bn: string }> = {
    "web-app": { en: "Web Application", bn: "ওয়েব অ্যাপ্লিকেশন" },
    "ai-tool": { en: "AI Tool & Agent", bn: "এআই টুল ও এজেন্ট" },
    automation: { en: "Automation & API", bn: "অটোমেশন ও এপিআই" },
    iot: { en: "IoT & Hardware", bn: "আইওটি ও হার্ডওয়্যার" },
    "research-project": { en: "Research & ML", bn: "রিসার্চ ও মেশিন লার্নিং" },
  };

  const categoryName = categoryLabels[caseStudy.category]?.[lang] || caseStudy.category;

  return (
    <article
      className={`group flex overflow-hidden rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] transition-colors h-full ${
        horizontal ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[var(--bg-surface-soft)] ${
          horizontal
            ? "aspect-[16/10] md:aspect-auto md:w-[46%] flex-shrink-0 border-b md:border-b-0 md:border-r border-[var(--border)]"
            : "aspect-[16/10] w-full border-b border-[var(--border)]"
        }`}
      >
        {caseStudy.thumbnail?.src ? (
          <img
            src={encodeURI(caseStudy.thumbnail.src)}
            alt={isBn ? caseStudy.thumbnail.alt_bn : caseStudy.thumbnail.alt_en}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-mono text-[var(--text-muted)]">
            {caseStudy.project_name}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-semibold">
              {categoryName}
            </span>
            <div className="flex items-center gap-2.5 text-[var(--text-muted)]">
              {caseStudy.project_links.live_url && (
                <a
                  href={caseStudy.project_links.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-primary)] transition-colors"
                  title="Live Demo"
                  aria-label="Live Demo"
                >
                  <FaExternalLinkAlt className="text-xs" />
                </a>
              )}
              {caseStudy.project_links.github_url && (
                <a
                  href={caseStudy.project_links.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-primary)] transition-colors"
                  title="GitHub Code"
                  aria-label="GitHub Repository"
                >
                  <FaGithub className="text-sm" />
                </a>
              )}
            </div>
          </div>

          <h3 className="font-display text-xl font-bold text-[var(--text-primary)] tracking-tight">
            {caseStudy.project_name}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
            {tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {caseStudy.tech_stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--bg-surface-soft)] text-[var(--text-secondary)] border border-[var(--border)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-3 border-t border-[var(--border)]">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:underline group/btn"
          >
            <span>{isBn ? "কেস স্টাডি পড়ুন" : "Read Case Study"}</span>
            <FaArrowRight className="text-xs group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
