"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeftIcon, BriefcaseIcon, BookOpenIcon } from "@heroicons/react/24/outline";

const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function NotFound() {
  const prefersReduced = useReducedMotion();

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-4 py-28 relative overflow-hidden">
      {/* Subtle Cobalt Editorial Radial Aura */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full blur-3xl opacity-15 dark:opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,119,182,0.55) 0%, rgba(0,180,216,0.2) 55%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Oversized Ghost Serif Watermark */}
      <span
        className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif italic text-[14rem] sm:text-[22rem] leading-none text-[#111827] dark:text-white opacity-[0.04] dark:opacity-[0.05] tracking-tight"
        aria-hidden="true"
      >
        404
      </span>

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: SILK_EASE }}
        className="relative z-10 w-full max-w-xl rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] p-8 sm:p-12 text-center shadow-[0_24px_60px_-28px_rgba(17,24,39,0.16)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
      >
        {/* Eyebrow Hairline */}
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="w-6 h-[1px] bg-[#0077B6] dark:bg-[#38BDF8]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#0077B6] dark:text-[#38BDF8] font-semibold">
            404 · Page Not Found
          </span>
          <span className="w-6 h-[1px] bg-[#0077B6] dark:bg-[#38BDF8]" aria-hidden="true" />
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12] mb-4">
          This page drifted{" "}
          <span className="font-serif italic font-normal text-[#0077B6] dark:text-[#38BDF8]">
            off the editorial map.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-8 leading-relaxed max-w-md mx-auto">
          The route you requested may have been moved, renamed, or archived. Return to the portfolio home or explore case studies and writing below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#111827] via-[#0077B6] to-[#0096C7] dark:from-[#0077B6] dark:to-[#38BDF8] dark:text-[#0C0E14] shadow-sm hover:opacity-95 transition-opacity"
          >
            <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[#0077B6] dark:hover:border-[#38BDF8] transition-colors"
          >
            <BriefcaseIcon className="w-4 h-4" aria-hidden="true" />
            <span>Case Studies</span>
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[#0077B6] dark:hover:border-[#38BDF8] transition-colors"
          >
            <BookOpenIcon className="w-4 h-4" aria-hidden="true" />
            <span>Tech Blog</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
