import React from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGlobe, FiLayers } from "react-icons/fi";
import type { CaseStudy } from "@/types/case-study";
import CaseStudyCard from "./CaseStudyCard";

interface CaseStudyListProps {
  caseStudies: CaseStudy[];
  lang: "en" | "bn";
}

export default function CaseStudyList({ caseStudies, lang }: CaseStudyListProps) {
  const isBn = lang === "bn";

  const t = {
    eyebrow: isBn ? "ইঞ্জিনিয়ারিং আর্কাইভ" : "Engineering Archive",
    titleA: isBn ? "বাস্তব কাজের" : "Selected Work &",
    titleB: isBn ? "কেস স্টাডি সমূহ।" : "Case Studies.",
    desc: isBn
      ? "বাস্তব সমস্যা সমাধান, কারিগরি চ্যালেঞ্জ, স্থাপত্য সিদ্ধান্ত এবং পরিমাপযোগ্য ফলাফলের বিস্তারিত বিশ্লেষণ। কোনো জেনেরিক মার্কেটিং নয় — শুধু খাঁটি প্রকৌশল।"
      : "Detailed architectural breakdowns of real-world systems, technical bottlenecks, engineering trade-offs, and measurable outcomes. Zero fluff — pure architecture.",
    switchText: isBn ? "View in English" : "বাংলায় দেখুন",
    switchHref: isBn ? "/work" : "/bn/work",
    allProjectsLabel: isBn
      ? "হোমপেজে সকল ৯টি প্রজেক্ট দেখুন"
      : "Explore all 9 shipped projects on the homepage",
    ctaEyebrow: isBn ? "পরবর্তী প্রজেক্ট" : "Start a Build",
    ctaH2: isBn
      ? "আপনার পরবর্তী প্রজেক্টের জন্য আর্কিটেকচার তৈরি করতে চান?"
      : "Need an engineer to architect your next product?",
    ctaDesc: isBn
      ? "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন থেকে শুরু করে কাস্টম এআই এজেন্ট ইন্টিগ্রেশন — আপনার লক্ষ্য পূরণে প্রস্তুত।"
      : "From full-stack Next.js & MERN applications to autonomous AI workflows — available for freelance, contract, and technical consulting.",
    ctaBtn: isBn ? "সার্ভিসেস ও হায়ার মি" : "Explore Services & Hire Me",
    servicesHref: isBn ? "/bn/services" : "/services",
  };

  const [featuredStudy, ...otherStudies] = caseStudies;

  return (
    <main
      className="min-h-screen pt-28 sm:pt-32 pb-24 relative overflow-x-clip"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[560px] h-[300px] rounded-full blur-[150px] opacity-12"
        style={{
          background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Editorial Masthead ── */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--border)] mb-12">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="section-eyebrow">{t.eyebrow}</span>
              <span className="h-px w-12 bg-[var(--border-strong)]" />
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {caseStudies.length}{" "}
                {isBn ? "টি গভীর বিশ্লেষণ" : caseStudies.length === 1 ? "deep dive" : "deep dives"}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.06]">
              {t.titleA} <span className="gradient-text">{t.titleB}</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {t.desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <Link
              href={t.switchHref}
              id="work-lang-switch"
              className="btn-ghost px-4 py-2 text-xs font-mono"
            >
              <FiGlobe className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>{t.switchText}</span>
            </Link>
          </div>
        </header>

        {/* ── Flagship Featured Case Study + Additional Studies Grid ── */}
        <section className="space-y-10 mb-16">
          {featuredStudy ? (
            <>
              <CaseStudyCard caseStudy={featuredStudy} lang={lang} featured />

              {otherStudies.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherStudies.map((cs) => (
                    <CaseStudyCard key={cs.slug} caseStudy={cs} lang={lang} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div
              className="text-center py-20 rounded-3xl border border-[var(--border)] p-8"
              style={{ background: "var(--bg-surface)" }}
            >
              <p className="text-sm text-[var(--text-secondary)]">
                {isBn
                  ? "নতুন কেস স্টাডি প্রস্তুত হচ্ছে..."
                  : "New case studies are currently being documented..."}
              </p>
            </div>
          )}

          {/* Bridge Strip to All 9 Homepage Projects */}
          <div
            className="rounded-2xl border border-[var(--border)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ background: "var(--bg-surface)" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)] flex-shrink-0"
                style={{ background: "var(--bg-base)" }}
              >
                <FiLayers className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {isBn
                    ? "আরও প্রজেক্ট দেখতে চান?"
                    : "Looking for the full shipped portfolio?"}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {isBn
                    ? "ওয়েব অ্যাপ, ফ্লাটার মোবাইল অ্যাপ, এআই/এমএল এবং আইওটি সিস্টেম সহ সকল ৯টি প্রজেক্ট।"
                    : "Web apps, Flutter mobile platforms, AI/ML models, and IoT hardware systems."}
                </p>
              </div>
            </div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline flex-shrink-0"
            >
              <span>{t.allProjectsLabel}</span>
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ── Bottom Architectural Consultation CTA ── */}
        <section>
          <div
            className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] p-8 sm:p-12 shadow-card"
            style={{ background: "var(--bg-surface)" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-[110px] opacity-15"
              style={{
                background: "radial-gradient(circle, var(--accent-secondary), transparent 70%)",
              }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="section-eyebrow">{t.ctaEyebrow}</span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  {t.ctaH2}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {t.ctaDesc}
                </p>
              </div>

              <Link
                href={t.servicesHref}
                id="work-bottom-services-cta"
                className="btn-primary px-7 py-3.5 text-sm self-start lg:self-auto flex-shrink-0"
              >
                <span>{t.ctaBtn}</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
