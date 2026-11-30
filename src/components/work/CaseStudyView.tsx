import React from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiAlertTriangle,
  FiGithub,
  FiGlobe,
  FiZap,
} from "react-icons/fi";
import type { CaseStudy } from "@/types/case-study";
import ArticleContent from "@/components/blog/ArticleContent";

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  lang: "en" | "bn";
}

function getSafeImageUrl(src?: string): string {
  if (!src) return "";
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  return encodeURI(src);
}

function getDisplayHost(url?: string): string {
  if (!url) return "production.app";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function CaseStudyView({ caseStudy, lang }: CaseStudyViewProps) {
  const isBn = lang === "bn";
  const content = isBn ? caseStudy.bangla : caseStudy.english;
  const seo = caseStudy.seo;
  const switchHref = isBn ? `/work/${caseStudy.slug}` : `/bn/work/${caseStudy.slug}`;
  const backHref = isBn ? "/bn/work" : "/work";
  const servicesHref = isBn ? "/bn/services#contact-form" : "/services#contact-form";
  const thumbSrc = getSafeImageUrl(caseStudy.thumbnail?.src);

  const currentUrl = isBn
    ? `https://zahidhasantonmoy.vercel.app/bn/work/${caseStudy.slug}`
    : `https://zahidhasantonmoy.vercel.app/work/${caseStudy.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["CreativeWork", "Article"],
    "@id": `${currentUrl}#casestudy`,
    headline: content.title,
    name: `${caseStudy.project_name} — Case Study`,
    description: isBn ? seo.meta_description_bn : seo.meta_description_en,
    inLanguage: isBn ? "bn" : "en",
    url: currentUrl,
    datePublished: caseStudy.published_date,
    dateModified: caseStudy.updated_date,
    author: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: "Zahid Hasan Tonmoy",
      url: "https://zahidhasantonmoy.vercel.app",
    },
    publisher: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: "Zahid Hasan Tonmoy",
    },
    keywords: caseStudy.tags.join(", "),
    mainEntityOfPage: currentUrl,
    image: caseStudy.thumbnail?.src
      ? `https://zahidhasantonmoy.vercel.app${caseStudy.thumbnail.src}`
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article
        className="min-h-screen pt-28 sm:pt-32 pb-24 relative overflow-x-clip"
        style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
      >
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[260px] rounded-full blur-[150px] opacity-10"
          style={{
            background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          {/* ── Top Breadcrumb & Language Switcher ── */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <FiArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isBn ? "সকল কেস স্টাডি" : "All Case Studies"}</span>
            </Link>

            <Link
              href={switchHref}
              id="casestudy-lang-switch"
              className="btn-ghost px-3.5 py-1.5 text-xs font-mono"
            >
              <FiGlobe className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{isBn ? "View in English" : "বাংলায় দেখুন"}</span>
            </Link>
          </div>

          {/* ── Editorial Case Study Masthead ── */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-2.5 py-1 rounded-lg font-mono text-[11px] uppercase tracking-wider font-semibold bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                {caseStudy.category}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {caseStudy.published_date}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.1] mb-4">
              {content.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-7">
              {isBn ? caseStudy.tagline_bn : caseStudy.tagline_en}
            </p>

            {/* Tech Stack & Action Links Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[var(--border)] mb-9">
              <div className="flex flex-wrap gap-1.5">
                {caseStudy.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs border border-[var(--border)] text-[var(--text-secondary)]"
                    style={{ background: "var(--bg-surface)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                {caseStudy.project_links.live_url && (
                  <a
                    href={caseStudy.project_links.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <span>{isBn ? "লাইভ অ্যাপ দেখুন" : "Live Demo"}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {caseStudy.project_links.github_url && (
                  <a
                    href={caseStudy.project_links.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost px-4 py-2 text-xs"
                  >
                    <FiGithub className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isBn ? "সোর্স কোড" : "GitHub"}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Browser-Framed Hero Visual */}
            {thumbSrc && (
              <div
                className="rounded-3xl border border-[var(--border-strong)] overflow-hidden shadow-card mb-10"
                style={{ background: "var(--bg-surface)" }}
              >
                <div
                  className="px-4 py-2.5 border-b border-[var(--border)] flex items-center justify-between gap-2"
                  style={{ background: "var(--bg-surface-elevated)" }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
                  </div>
                  <span
                    className="font-mono text-[11px] text-[var(--text-secondary)] px-3 py-0.5 rounded-md border border-[var(--border)] truncate max-w-xs"
                    style={{ background: "var(--bg-base)" }}
                  >
                    {getDisplayHost(caseStudy.project_links.live_url)}
                  </span>
                  <span className="w-10" />
                </div>

                <div
                  className="relative aspect-[16/10] w-full overflow-hidden"
                  style={{ background: "var(--bg-surface-elevated)" }}
                >
                  <img
                    src={thumbSrc}
                    alt={isBn ? caseStudy.thumbnail.alt_bn : caseStudy.thumbnail.alt_en}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            )}

            {/* ── Executive GEO Snapshot Callout ── */}
            <div
              className="rounded-2xl border border-[var(--accent-primary)]/30 p-6 sm:p-7"
              style={{ background: "var(--accent-soft)" }}
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-[var(--accent-primary)] mb-2.5">
                <FiZap className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isBn
                    ? "সংক্ষিপ্ত সারসংক্ষেপ (Executive Summary)"
                    : "Executive Snapshot & Problem Statement"}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                {content.problem}
              </p>
            </div>
          </header>

          {/* ── Main Architecture Article ── */}
          <div className="mb-12">
            <div
              className="rounded-3xl border border-[var(--border)] p-6 sm:p-10 shadow-card"
              style={{ background: "var(--bg-surface)" }}
            >
              <ArticleContent content={content.article} />
            </div>
          </div>

          {/* ── Challenge vs. Measurable Results Side-by-Side ── */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div
              className="rounded-3xl border border-amber-500/30 p-6 sm:p-7 shadow-card"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-amber-500 mb-3">
                <FiAlertTriangle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>
                  {isBn ? "মূল কারিগরি চ্যালেঞ্জ" : "Core Challenge & Breakthrough"}
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {content.challenge}
              </p>
            </div>

            <div
              className="rounded-3xl border border-[var(--accent-primary)]/35 p-6 sm:p-7 shadow-card"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-[var(--accent-primary)] mb-3">
                <FiCheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>
                  {isBn ? "বাস্তব ফলাফল ও অর্জন" : "Measurable Results & Impact"}
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {content.result}
              </p>
            </div>
          </section>

          {/* ── Bottom Conversion CTA ── */}
          <section>
            <div
              className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] p-8 sm:p-10 shadow-card"
              style={{ background: "var(--bg-surface)" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-16 w-64 h-64 rounded-full blur-[110px] opacity-15"
                style={{
                  background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
                }}
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl space-y-2.5">
                  <span className="section-eyebrow">
                    {isBn ? "একসাথে কাজ করুন" : "Work Together"}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {isBn
                      ? "আপনার প্রজেক্টের জন্য একই মানের আর্কিটেকচার চান?"
                      : "Need production-ready architecture like this?"}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isBn
                      ? "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন, এআই এজেন্ট বা কাস্টম ব্যাকএন্ড — আপনার প্রজেক্টের রিকোয়ারমেন্ট নিয়ে বিস্তারিত আলোচনা করা যাক।"
                      : "From high-performance web applications to autonomous AI workflows, I help teams ship resilient products."}
                  </p>
                </div>

                <Link
                  href={servicesHref}
                  id="casestudy-bottom-cta"
                  className="btn-primary px-6 py-3.5 text-sm self-start md:self-auto flex-shrink-0"
                >
                  <span>
                    {isBn ? "হায়ার করুন ও প্রজেক্ট শুরু করুন" : "Start a Project"}
                  </span>
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
