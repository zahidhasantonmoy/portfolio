import React from "react";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub, FaArrowRight } from "react-icons/fa";
import type { CaseStudy } from "@/types/case-study";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  lang: "en" | "bn";
}

export default function CaseStudyCard({ caseStudy, lang }: CaseStudyCardProps) {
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
    <article className="ocean-card group relative flex flex-col overflow-hidden rounded-3xl h-full">
      <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#03045E]/10 dark:bg-[#020520]">
        {caseStudy.thumbnail?.src ? (
          <img
            src={encodeURI(caseStudy.thumbnail.src)}
            alt={isBn ? caseStudy.thumbnail.alt_bn : caseStudy.thumbnail.alt_en}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-mono text-[var(--text-muted)]">
            {caseStudy.project_name}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/85 via-[#03045E]/20 to-transparent" />

        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#03045E]/80 text-[#CAF0F8] border border-[#90E0EF]/35 backdrop-blur-md">
            {categoryName}
          </span>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2">
          {caseStudy.project_links.live_url && (
            <a
              href={caseStudy.project_links.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#03045E]/80 border border-[#90E0EF]/30 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] transition-colors"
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
              className="p-2 rounded-xl bg-[#03045E]/80 border border-[#90E0EF]/30 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] transition-colors"
              title="GitHub Code"
              aria-label="GitHub Repository"
            >
              <FaGithub className="text-sm" />
            </a>
          )}
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-xl font-bold text-white tracking-tight">
            {caseStudy.project_name}
          </h3>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2 leading-relaxed">
          {tagline}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {caseStudy.tech_stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#CAF0F8]/70 text-[#03045E] border border-[#90E0EF]/80 dark:bg-[#0077B6]/25 dark:text-[#CAF0F8] dark:border-[#00B4D8]/30"
            >
              {tech}
            </span>
          ))}
          {caseStudy.tech_stack.length > 4 && (
            <span className="px-2 py-1 rounded-lg text-xs font-mono text-[var(--text-muted)] bg-[var(--bg-surface-soft)]">
              +{caseStudy.tech_stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto pt-2">
          <Link
            href={detailHref}
            className="w-full inline-flex items-center justify-between px-5 py-3 rounded-2xl text-sm font-semibold transition-all group/btn border border-[var(--border-strong)] bg-[var(--bg-surface-soft)] text-[var(--text-primary)] hover:bg-[#0077B6] hover:text-white hover:border-[#0077B6] dark:hover:bg-[#00B4D8] dark:hover:text-[#020520] dark:hover:border-[#00B4D8]"
          >
            <span>{isBn ? "কেস স্টাডি পড়ুন" : "Read Case Study"}</span>
            <FaArrowRight className="text-xs group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
