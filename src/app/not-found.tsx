"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiBookOpen, FiHome } from 'react-icons/fi';

export default function NotFound() {
  return (
    <main
      className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center relative overflow-hidden"
      style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 max-w-lg w-full surface-card rounded-3xl p-8 sm:p-12 text-center"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-3">
          Error 404
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8">
          The route you&apos;re looking for doesn&apos;t exist or may have moved. Head back to the portfolio or explore the latest engineering articles.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary w-full sm:w-auto">
            <FiHome className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link href="/blog" className="btn-ghost w-full sm:w-auto">
            <FiBookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Read Blog</span>
          </Link>
        </div>
        <div className="mt-6 pt-5 border-t border-[var(--border)]">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <FiArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Go back to previous page</span>
          </button>
        </div>
      </motion.div>
    </main>
  );
}
