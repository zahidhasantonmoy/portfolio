"use client";

import Link from "next/link";
import { ArrowLeftIcon, BriefcaseIcon, BookOpenIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-4 py-28 relative overflow-hidden">
      <div className="absolute inset-0 ocean-grid-bg opacity-60 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, #00B4D8 0%, #CAF0F8 60%, transparent 100%)" }}
        aria-hidden="true"
      />

      <div className="ocean-card rounded-3xl p-8 sm:p-12 max-w-xl w-full text-center relative z-10">
        <span className="ocean-pill mb-5">404 · Uncharted Waters</span>
        <h1 className="font-display text-6xl sm:text-7xl font-extrabold gradient-text mb-4">
          404
        </h1>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-3">
          This route drifted off the map.
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-8 leading-relaxed">
          The page you&apos;re looking for may have moved or doesn&apos;t exist. Navigate back to the portfolio or explore case studies and articles below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary text-sm">
            <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link href="/work" className="btn-ghost text-sm">
            <BriefcaseIcon className="w-4 h-4" aria-hidden="true" />
            <span>Case Studies</span>
          </Link>
          <Link href="/blog" className="btn-ghost text-sm">
            <BookOpenIcon className="w-4 h-4" aria-hidden="true" />
            <span>Tech Blog</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
