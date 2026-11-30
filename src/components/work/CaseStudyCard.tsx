import React from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiGlobe } from "react-icons/fi";
import type { CaseStudy } from "@/types/case-study";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  lang: "en" | "bn";
  featured?: boolean;
}

const categoryLabels: Record<string, { en: string; bn: string }> = {
  "web-app": { en: "Web Application", bn: "ওয়েব অ্যাপ্লিকেশন" },
  "ai-tool": { en: "AI Tool & Agent", bn: "এআই টুল ও এজেন্ট" },
  automation: { en: "Automation & API", bn: "অটোমেশন ও এপিআই" },
  iot: { en: "IoT & Hardware", bn: "আইওটি ও হার্ডওয়্যার" },
  "research-project": { en: "Research & ML", bn: "রিসার্চ ও মেশিন লার্নিং" },
};

function getSafeImageUrl(src?: string): string {
  if (!src) return "";
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  return encodeURI(src);
}

function getDisplayHost(url?: string): string {
  if (!url) return "case-study.local";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function CaseStudyCard({
  caseStudy,
  lang,
  featured = false,
}: CaseStudyCardProps) {
  const isBn = lang === "bn";
  const content = isBn ? caseStudy.bangla : caseStudy.english;
  const tagline = isBn ? caseStudy.tagline_bn : caseStudy.tagline_en;
  const detailHref = isBn ? `/bn/work/${caseStudy.slug}` : `/work/${caseStudy.slug}`;
  const categoryName = categoryLabels[caseStudy.category]?.[lang] || caseStudy.category;
  const thumbSrc = getSafeImageUrl(caseStudy.thumbnail?.src);

  if (featured) {
    return (
      <article
        className="group relative rounded-3xl border border-[var(--border-strong)] overflow-hidden shadow-card transition-all duration-200 hover:border-[var(--accent-primary)]/45"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 6 Cols — Browser-Framed Preview Canvas */}
          <div
            className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[var(--border)]"
            style={{ background: "var(--bg-base)" }}
          >
            <div
              className="rounded-2xl border border-[var(--border-strong)] overflow-hidden shadow-sm"
              style={{ background: "var(--bg-surface)" }}
            >
              {/* Browser Top Bar */}
              <div
                className="px-4 py-2.5 border-b border-[var(--border)] flex items-center justify-between gap-2"
                style={{ background: "var(--bg-surface-elevated)" }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
                </div>
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[var(--border)] font-mono text-[10px] text-[var(--text-secondary)] truncate max-w-[200px]"
                  style={{ background: "var(--bg-base)" }}
                >
                  <FiGlobe className="w-3 h-3 text-[var(--accent-primary)] flex-shrink-0" />
                  <span className="truncate">
                    {getDisplayHost(caseStudy.project_links.live_url)}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {caseStudy.published_date}
                </span>
              </div>

              {/* Thumbnail Stage */}
              <Link
                href={detailHref}
                className="block relative aspect-[16/10] w-full overflow-hidden"
                style={{ background: "var(--bg-surface-elevated)" }}
              >
                {thumbSrc ? (
                  <img
                    src={thumbSrc}
                    alt={isBn ? caseStudy.thumbnail.alt_bn : caseStudy.thumbnail.alt_en}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-mono text-sm text-[var(--text-muted)]">
                    {caseStudy.project_name}
                  </div>
                )}
              </Link>
            </div>
          </div>

          {/* Right 6 Cols — Executive Architecture Summary */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <span>{isBn ? "ফিচার্ড কেস স্টাডি" : "Featured Case Study"}</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {categoryName}
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                  <Link
                    href={detailHref}
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {caseStudy.project_name}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)] mt-2 leading-relaxed">
                  {tagline}
                </p>
              </div>

              {content.problem && (
                <p
                  className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 pl-3.5 border-l-2"
                  style={{ borderColor: "var(--accent-primary)" }}
                >
                  {content.problem}
                </p>
              )}

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {caseStudy.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg font-mono text-[11px] border border-[var(--border)] text-[var(--text-secondary)]"
                    style={{ background: "var(--bg-base)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
              <Link href={detailHref} className="btn-primary px-5 py-2.5 text-xs sm:text-sm">
                <span>{isBn ? "সম্পূর্ণ কেস স্টাডি পড়ুন" : "Read Full Case Study"}</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              {caseStudy.project_links.live_url && (
                <a
                  href={caseStudy.project_links.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost px-4 py-2.5 text-xs"
                >
                  <span>{isBn ? "লাইভ ডেমো" : "Live Demo"}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              {caseStudy.project_links.github_url && (
                <a
                  href={caseStudy.project_links.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository"
                  className="btn-ghost px-3.5 py-2.5 text-xs"
                >
                  <FiGithub className="w-4 h-4" aria-hidden="true" />
                  <span>{isBn ? "কোড" : "Source"}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] hover:border-[var(--accent-primary)]/45 shadow-card transition-all duration-200"
      style={{ background: "var(--bg-surface)" }}
    >
      {/* Thumbnail */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)]"
        style={{ background: "var(--bg-surface-elevated)" }}
      >
        <Link href={detailHref} className="block w-full h-full">
          {thumbSrc ? (
            <img
              src={thumbSrc}
              alt={isBn ? caseStudy.thumbnail.alt_bn : caseStudy.thumbnail.alt_en}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-sm text-[var(--text-muted)]">
              {caseStudy.project_name}
            </div>
          )}
        </Link>

        {/* Category Pill */}
        <div className="absolute top-3.5 left-3.5">
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase tracking-wider font-semibold backdrop-blur-md border border-white/15 text-white"
            style={{ background: "rgba(9, 10, 13, 0.78)" }}
          >
            {categoryName}
          </span>
        </div>

        {/* Quick External Links */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
          {caseStudy.project_links.live_url && (
            <a
              href={caseStudy.project_links.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg text-white inline-flex items-center justify-center backdrop-blur-md border border-white/15 hover:border-emerald-400 transition-colors"
              style={{ background: "rgba(9, 10, 13, 0.78)" }}
              title="Live Demo"
              aria-label="Live Demo"
            >
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {caseStudy.project_links.github_url && (
            <a
              href={caseStudy.project_links.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg text-white inline-flex items-center justify-center backdrop-blur-md border border-white/15 hover:border-emerald-400 transition-colors"
              style={{ background: "rgba(9, 10, 13, 0.78)" }}
              title="GitHub Code"
              aria-label="GitHub Repository"
            >
              <FiGithub className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Body Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <div>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            {caseStudy.published_date}
          </span>
          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] mt-0.5">
            <Link href={detailHref} className="hover:text-[var(--accent-primary)] transition-colors">
              {caseStudy.project_name}
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 line-clamp-2 leading-relaxed">
            {tagline}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {caseStudy.tech_stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md font-mono text-[11px] border border-[var(--border)] text-[var(--text-secondary)]"
              style={{ background: "var(--bg-base)" }}
            >
              {tech}
            </span>
          ))}
          {caseStudy.tech_stack.length > 4 && (
            <span className="px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]">
              +{caseStudy.tech_stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-[var(--border)]">
          <Link
            href={detailHref}
            className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl font-mono text-xs font-semibold border border-[var(--border-strong)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
            style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
          >
            <span>{isBn ? "কেস স্টাডি পড়ুন" : "Read Case Study"}</span>
            <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
