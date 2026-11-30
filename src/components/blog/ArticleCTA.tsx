"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

interface ArticleCTAProps {
  lang?: "en" | "bn";
}

export default function ArticleCTA({ lang = "en" }: ArticleCTAProps) {
  const isBn = lang === "bn";

  const bullets = isBn
    ? [
        "ফুল-স্ট্যাক এমভিপি (MVP) ডেভেলপমেন্ট",
        "অটোনোমাস এআই এজেন্ট ও এলএলএম ইন্টিগ্রেশন",
        "পারফেক্ট এসইও ও সর্বোচ্চ পারফরম্যান্স",
        "ক্লিন কোড ও মডার্ন আর্কিটেকচার",
      ]
    : [
        "Fast MVP Launch (2–4 weeks)",
        "AI Agent & LLM API Integration",
        "Core Web Vitals & Technical SEO",
        "Production-Ready Clean Architecture",
      ];

  return (
    <div
      className="relative my-12 overflow-hidden rounded-3xl border border-[var(--border-strong)] p-7 sm:p-10 shadow-card"
      style={{ background: "var(--bg-surface)" }}
    >
      {/* Subtle Ambient Dual Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[110px] opacity-15"
        style={{
          background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full blur-[110px] opacity-10"
        style={{
          background: "radial-gradient(circle, var(--accent-secondary), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        {/* Left side */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 text-[var(--accent-primary)] font-mono text-[11px] font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>
              {isBn
                ? "ফ্রিল্যান্স ও কনট্রাক্ট প্রজেক্টের জন্য উন্মুক্ত"
                : "Available for Freelance & Contract Work"}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight leading-tight">
            {isBn ? (
              <>
                কাস্টম ওয়েব অ্যাপ বা{" "}
                <span className="gradient-text">এআই অটোমেশন</span> বানাতে চান?
              </>
            ) : (
              <>
                Need a High-Performance Web App or{" "}
                <span className="gradient-text">Custom AI Solution?</span>
              </>
            )}
          </h3>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {isBn
              ? "আমি স্টার্টআপ ও আধুনিক ব্যবসার জন্য স্কেলেবল ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন (Next.js, React, Node, PostgreSQL) এবং ইন্টেলিজেন্ট এআই এজেন্ট সলিউশন তৈরি করি।"
              : "I help founders, businesses, and engineering teams ship resilient web applications, clean backend architectures, and autonomous AI workflows."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs font-medium text-[var(--text-primary)]">
            {bullets.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <FiCheckCircle
                  className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right side: Action Buttons */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0 w-full lg:w-auto">
          <Link
            href={isBn ? "/bn/services#contact-form" : "/services#contact-form"}
            className="btn-primary px-6 py-3.5 text-sm whitespace-nowrap"
          >
            <span>{isBn ? "হায়ার করুন / প্রজেক্ট শুরু করুন" : "Start a Project"}</span>
            <FiArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            href="/#projects"
            className="btn-ghost px-6 py-3 text-xs sm:text-sm whitespace-nowrap"
          >
            <span>{isBn ? "পূর্ববর্তী প্রজেক্ট দেখুন" : "Explore Projects"}</span>
            <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
