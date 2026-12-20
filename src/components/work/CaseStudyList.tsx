import React from "react";
import Link from "next/link";
import { FaLanguage, FaArrowRight } from "react-icons/fa";
import type { CaseStudy } from "@/types/case-study";
import type { PortfolioProject } from "@/components/SelectedWork";
import CaseStudyCard from "./CaseStudyCard";
import ProjectArchive from "./ProjectArchive";

interface CaseStudyListProps {
  caseStudies: CaseStudy[];
  projects?: PortfolioProject[];
  lang: "en" | "bn";
}

export default function CaseStudyList({
  caseStudies,
  projects = [],
  lang,
}: CaseStudyListProps) {
  const isBn = lang === "bn";

  const t = {
    eyebrow: isBn ? "কাজ ও কেস স্টাডি" : "Work & Case Studies",
    titleA: isBn ? "বাস্তব কাজের" : "Selected",
    titleB: isBn ? "আর্কাইভ" : "work & archive.",
    desc: isBn
      ? "ওয়েব অ্যাপ্লিকেশন, এআই এজেন্ট, ডেটা অ্যানালিটিক্স এবং মোবাইল অ্যাপের বিস্তারিত কেস স্টাডি ও সম্পূর্ণ প্রজেক্ট সংগ্রহ।"
      : "Featured engineering case studies alongside the complete archive of shipped web, mobile, AI, and IoT builds.",
    switchText: isBn ? "View in English" : "বাংলায় দেখুন",
    switchHref: isBn ? "/work" : "/bn/work",
    csHeading: isBn ? "বিস্তারিত কেস স্টাডি" : "Featured Case Studies",
    ctaH2: isBn
      ? "একসাথে কিছু তৈরি করতে চান?"
      : "Have a project or role in mind?",
    ctaDesc: isBn
      ? "ফুল-স্ট্যাক ওয়েব অ্যাপ, এআই এজেন্ট, ডেটা অ্যানালিটিক্স বা ডিজিটাল গ্রোথ — কথা বলুন।"
      : "Available for full-stack builds, AI automation, analytics, and growth consulting worldwide.",
    ctaBtn: isBn ? "সার্ভিসেস দেখুন" : "Explore Services",
    servicesHref: isBn ? "/bn/services" : "/services",
  };

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-20 bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Unified Minimal Editorial Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              {t.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
              {t.titleA}{" "}
              <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                {t.titleB}
              </span>
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {t.desc}
            </p>
          </div>

          <Link
            href={t.switchHref}
            id="work-lang-switch"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors w-fit flex-shrink-0"
          >
            <FaLanguage className="text-sm" /> {t.switchText}
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Featured Case Studies */}
        {caseStudies.length > 0 && (
          <section className="space-y-6">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                {isBn ? "আর্কিটেকচার ডিপ-ডাইভ" : "Deep Dives"}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {t.csHeading}
              </h2>
            </div>

            <div
              className={
                caseStudies.length === 1
                  ? "grid grid-cols-1 gap-6"
                  : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              }
            >
              {caseStudies.map((cs) => (
                <CaseStudyCard
                  key={cs.slug}
                  caseStudy={cs}
                  lang={lang}
                  horizontal={caseStudies.length === 1}
                />
              ))}
            </div>
          </section>
        )}

        {/* Complete 9-Project Filterable Archive */}
        {projects.length > 0 && (
          <div className={caseStudies.length > 0 ? "pt-12 border-t border-[var(--border)]" : ""}>
            <ProjectArchive projects={projects} lang={lang} />
          </div>
        )}

        {/* Adaptive Bottom CTA */}
        <section className="rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {t.ctaH2}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.ctaDesc}
            </p>
          </div>
          <Link
            href={t.servicesHref}
            id="work-bottom-services-cta"
            className="btn-primary rounded-full text-sm px-6 py-3 w-fit flex-shrink-0 group"
          >
            <span>{t.ctaBtn}</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </section>
      </div>
    </main>
  );
}
