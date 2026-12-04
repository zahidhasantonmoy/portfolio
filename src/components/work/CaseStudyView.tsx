import React from "react";
import Link from "next/link";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaLanguage,
  FaArrowLeft,
  FaCheckCircle,
  FaLightbulb,
  FaExclamationTriangle,
  FaRocket,
} from "react-icons/fa";
import type { CaseStudy } from "@/types/case-study";
import ArticleContent from "@/components/blog/ArticleContent";

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  lang: "en" | "bn";
}

export default function CaseStudyView({ caseStudy, lang }: CaseStudyViewProps) {
  const isBn = lang === "bn";
  const content = isBn ? caseStudy.bangla : caseStudy.english;
  const seo = caseStudy.seo;
  const switchHref = isBn ? `/work/${caseStudy.slug}` : `/bn/work/${caseStudy.slug}`;
  const backHref = isBn ? "/bn/work" : "/work";
  const servicesHref = isBn ? "/bn/services#contact-form" : "/services#contact-form";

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

      <article className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] pt-28 pb-20">
        {/* Top Bar */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-8 flex items-center justify-between gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <FaArrowLeft className="text-xs" />
            <span>{isBn ? "সকল কেস স্টাডি" : "All Case Studies"}</span>
          </Link>

          <Link
            href={switchHref}
            id="casestudy-lang-switch"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-all"
          >
            <FaLanguage className="text-sm" />
            <span>{isBn ? "View in English" : "বাংলায় দেখুন"}</span>
          </Link>
        </div>

        {/* Hero Header */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 mb-12">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="ocean-pill">{caseStudy.category.toUpperCase()}</span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {caseStudy.published_date}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.12] mb-4">
            {content.title}
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
            {isBn ? caseStudy.tagline_bn : caseStudy.tagline_en}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[var(--border)] mb-8">
            <div className="flex flex-wrap gap-2">
              {caseStudy.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-[#CAF0F8]/70 text-[#03045E] border border-[#90E0EF] dark:bg-[#0077B6]/25 dark:text-[#CAF0F8] dark:border-[#00B4D8]/35"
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
                  className="btn-primary text-xs py-2.5 px-4"
                >
                  <span>{isBn ? "লাইভ অ্যাপ দেখুন" : "Live Demo"}</span>
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
              )}
              {caseStudy.project_links.github_url && (
                <a
                  href={caseStudy.project_links.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs py-2.5 px-4"
                >
                  <FaGithub className="text-sm" />
                  <span>{isBn ? "সোর্স কোড" : "GitHub"}</span>
                </a>
              )}
            </div>
          </div>

          {caseStudy.thumbnail?.src && (
            <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-[var(--border-strong)] shadow-ocean-md bg-[#03045E] mb-10">
              <img
                src={encodeURI(caseStudy.thumbnail.src)}
                alt={isBn ? caseStudy.thumbnail.alt_bn : caseStudy.thumbnail.alt_en}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}

          {/* Executive Summary Callout */}
          <div className="rounded-3xl border border-[#90E0EF] dark:border-[#00B4D8]/35 bg-[#CAF0F8]/45 dark:bg-[#0077B6]/20 p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#0077B6] dark:text-[#90E0EF] font-mono font-bold text-xs uppercase tracking-wider mb-2">
              <FaLightbulb />
              <span>
                {isBn ? "সংক্ষিপ্ত সারসংক্ষেপ (Executive Summary)" : "Executive Snapshot & Overview"}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed font-medium">
              {content.problem}
            </p>
          </div>
        </header>

        {/* Main Markdown Article */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-14">
          <div className="ocean-card rounded-3xl p-6 sm:p-10">
            <ArticleContent content={content.article} />
          </div>
        </div>

        {/* Challenge & Breakthrough */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-12">
          <div className="rounded-3xl border border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/25 p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-amber-700 dark:text-amber-400 font-display font-bold text-base mb-3">
              <FaExclamationTriangle />
              <span>
                {isBn
                  ? "আসল কারিগরি চ্যালেঞ্জ ও সমাধান"
                  : "Core Engineering Challenge & Breakthrough"}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
              {content.challenge}
            </p>
          </div>
        </section>

        {/* Measurable Results */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-14">
          <div className="rounded-3xl border border-[#00B4D8]/40 bg-[#CAF0F8]/35 dark:bg-[#0077B6]/20 p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#0077B6] dark:text-[#90E0EF] font-display font-bold text-base mb-3">
              <FaCheckCircle />
              <span>{isBn ? "বাস্তব ফলাফল ও অর্জন" : "Measurable Results & Impact"}</span>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
              {content.result}
            </p>
          </div>
        </section>

        {/* Conversion CTA */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#0096C7] p-8 sm:p-12 text-white shadow-ocean-lg text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
              {isBn
                ? "আপনার প্রজেক্টের জন্য একই মানের আর্কিটেকচার চান?"
                : "Looking for Similar Production-Ready Architecture?"}
            </h2>
            <p className="text-[#CAF0F8] text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              {isBn
                ? "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন, এআই এজেন্ট বা কাস্টম ব্যাকএন্ড — আপনার প্রজেক্টের রিকোয়ারমেন্ট নিয়ে বিস্তারিত আলোচনা করা যাক।"
                : "From high-performance web applications to autonomous AI workflows, I help founders turn ideas into resilient products."}
            </p>
            <Link
              href={servicesHref}
              id="casestudy-bottom-cta"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-white text-[#03045E] font-bold text-sm sm:text-base shadow-lg hover:bg-[#CAF0F8] transition-all"
            >
              <FaRocket />
              <span>{isBn ? "হায়ার করুন ও প্রজেক্ট শুরু করুন" : "Hire Me / Start a Project"}</span>
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
