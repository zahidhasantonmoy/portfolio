import React from "react";
import Link from "next/link";
import { FaLanguage, FaRocket, FaArrowRight } from "react-icons/fa";
import type { CaseStudy } from "@/types/case-study";
import CaseStudyCard from "./CaseStudyCard";

interface CaseStudyListProps {
  caseStudies: CaseStudy[];
  lang: "en" | "bn";
}

export default function CaseStudyList({ caseStudies, lang }: CaseStudyListProps) {
  const isBn = lang === "bn";

  const t = {
    badge: isBn
      ? "প্রোডাকশন-গ্রেড আর্কিটেকচার ও কেস স্টাডি"
      : "Production-Grade Engineering & Case Studies",
    titleA: isBn ? "বাস্তব কাজের" : "Selected",
    titleB: isBn ? "কেস স্টাডি সমূহ" : "Work & Case Studies",
    desc: isBn
      ? "বাস্তব সমস্যা সমাধান, কারিগরি চ্যালেঞ্জ, স্থাপত্য সিদ্ধান্ত এবং পরিমাপযোগ্য ফলাফলের বিস্তারিত বিশ্লেষণ। কোনো জেনেরিক মার্কেটিং নয় — শুধু খাঁটি প্রকৌশল।"
      : "Detailed architectural breakdowns of real-world solutions, technical bottlenecks, system trade-offs, and measurable impact. No marketing fluff — pure engineering.",
    switchText: isBn ? "View in English" : "বাংলায় দেখুন",
    switchHref: isBn ? "/work" : "/bn/work",
    ctaH2: isBn
      ? "আপনার পরবর্তী প্রজেক্টের জন্য আর্কিটেকচার তৈরি করতে চান?"
      : "Need an Architect for Your Next Big Project?",
    ctaDesc: isBn
      ? "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন থেকে শুরু করে কাস্টম এআই এজেন্ট ইন্টিগ্রেশন — আপনার লক্ষ্য পূরণে প্রস্তুত।"
      : "From full-stack web applications to autonomous AI workflows — available for freelance, contract, and technical consulting.",
    ctaBtn: isBn ? "সার্ভিসেস ও হায়ার মি" : "Explore Services & Hire Me",
    servicesHref: isBn ? "/bn/services" : "/services",
  };

  return (
    <main className="min-h-screen pt-28 pb-20 bg-[var(--bg-base)] text-[var(--text-primary)] relative overflow-hidden">
      <div className="absolute inset-0 ocean-grid-bg opacity-50 pointer-events-none" aria-hidden="true" />

      <section className="relative px-4 sm:px-6 max-w-5xl mx-auto text-center mb-16 z-10">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <Link
            href={t.switchHref}
            id="work-lang-switch"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-all"
          >
            <FaLanguage className="text-sm" /> {t.switchText}
          </Link>
          <span className="ocean-pill">{t.badge}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5 text-[var(--text-primary)]">
          {t.titleA} <span className="gradient-text">{t.titleB}</span>
        </h1>

        <p className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto text-[var(--text-secondary)]">
          {t.desc}
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 relative z-10">
        {caseStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {caseStudies.map((cs) => (
              <CaseStudyCard key={cs.slug} caseStudy={cs} lang={lang} />
            ))}
          </div>
        ) : (
          <div className="ocean-card text-center py-20 rounded-3xl p-8">
            <p className="text-sm text-[var(--text-secondary)]">
              {isBn
                ? "নতুন কেস স্টাডি প্রস্তুত হচ্ছে..."
                : "New case studies are currently being documented..."}
            </p>
          </div>
        )}
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#0096C7] p-8 sm:p-12 text-center text-white shadow-ocean-lg">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
            {t.ctaH2}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-7 text-[#CAF0F8]">
            {t.ctaDesc}
          </p>
          <Link
            href={t.servicesHref}
            id="work-bottom-services-cta"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-[#03045E] hover:bg-[#CAF0F8] font-bold text-sm sm:text-base shadow-lg transition-all group"
          >
            <FaRocket className="text-sm" />
            <span>{t.ctaBtn}</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}
