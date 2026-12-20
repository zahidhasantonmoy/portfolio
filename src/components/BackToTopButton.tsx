"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpIcon } from "@heroicons/react/24/outline";

export default function BackToTopButton() {
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      whileHover={prefersReduced ? undefined : { y: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      aria-label="Back to top"
      className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors focus-ring cursor-pointer"
    >
      <span>Back to top</span>
      <ArrowUpIcon
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </motion.button>
  );
}

