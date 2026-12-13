"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  RocketLaunchIcon,
  AcademicCapIcon,
  CpuChipIcon,
} from "@heroicons/react/24/outline";
import HeroRoleCycler from "./HeroRoleCycler";
import HeroActionRow from "./HeroActionRow";

interface HeroContentMotionProps {
  name: string;
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

const TRUST_FACTS = [
  { icon: RocketLaunchIcon, label: "9+ Shipped Builds" },
  { icon: AcademicCapIcon, label: "BSc CSE · BUBT" },
  { icon: CpuChipIcon, label: "Web, Mobile & AI" },
] as const;

export default function HeroContentMotion({ name }: HeroContentMotionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="lg:col-span-7 space-y-5 sm:space-y-6">
      {/* Beat 1: Calm Live Availability Pill with Silk Glide */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: SILK_EASE }}
      >
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]" />
          </span>
          <span className="font-mono text-[11px] sm:text-xs font-medium tracking-wide text-[var(--text-secondary)]">
            Available for work · Dhaka &amp; Remote
          </span>
        </div>
      </motion.div>

      {/* Beat 2: Editorial Headline + Drawing Cobalt Accent Rule + Kinetic Specialty */}
      <div className="space-y-3">
        <motion.div
          initial={prefersReduced ? false : { y: 16, opacity: 0.01 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.52, delay: prefersReduced ? 0 : 0.05, ease: SILK_EASE }}
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.2rem] font-extrabold tracking-tight leading-[1.04] text-[var(--text-primary)]">
            {name}
          </h1>
          {/* Subtle Architectural Cobalt Accent Line Drawing Left-to-Right */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 0.2, ease: SILK_EASE }}
            className="h-[2px] w-20 mt-3 rounded-full bg-gradient-to-r from-[#0077B6] to-[#38BDF8] origin-left"
          />
        </motion.div>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.12, ease: SILK_EASE }}
          className="text-xl sm:text-2xl lg:text-[1.85rem] text-[var(--text-secondary)] leading-snug"
        >
          <span className="font-sans font-medium">I build effortless </span>
          <span className="text-[1.65rem] sm:text-[2rem] lg:text-[2.3rem] leading-none">
            <HeroRoleCycler />
          </span>
        </motion.p>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.18, ease: SILK_EASE }}
          className="text-sm sm:text-base lg:text-[1.0625rem] text-[var(--text-secondary)] max-w-xl leading-relaxed"
        >
          AI Engineer &amp; Full-Stack Developer turning complex ideas into fast, reliable web platforms, mobile apps, and intelligent workflows with Next.js, Node.js, PostgreSQL, and Python.
        </motion.p>
      </div>

      {/* Beat 3: Staggered Sculpted Pill CTAs + Direct Connect Strip */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.24, ease: SILK_EASE }}
      >
        <HeroActionRow />
      </motion.div>

      {/* Beat 4: Interactive Staggered Hairline Proof Ribbon */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.32, ease: SILK_EASE }}
        className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2.5 max-w-xl"
      >
        {TRUST_FACTS.map(({ icon: Icon, label }) => (
          <motion.div
            key={label}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Icon
              className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
              aria-hidden="true"
            />
            <span>{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
