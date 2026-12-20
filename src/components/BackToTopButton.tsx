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
      className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141824] border border-[#232735] text-[#E5E7EB] hover:border-[#38BDF8] hover:text-[#38BDF8] font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
    >
      <span>Back to top</span>
      <ArrowUpIcon
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </motion.button>
  );
}

