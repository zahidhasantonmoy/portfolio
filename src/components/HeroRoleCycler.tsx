"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SPECIALTIES = [
  "Full-Stack Web Apps.",
  "Autonomous AI Agents.",
  "Fast Digital Products.",
] as const;

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroRoleCycler() {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SPECIALTIES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused]);

  const current = SPECIALTIES[index];

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative inline-grid align-bottom overflow-hidden pt-0.5 pb-1.5 -mb-1.5"
    >
      {/* Invisible widest phrase keeps box height/width rock-solid with zero layout shift */}
      <span
        className="col-start-1 row-start-1 invisible select-none font-serif italic font-normal"
        aria-hidden="true"
      >
        Autonomous AI Agents.
      </span>

      <AnimatePresence initial={false}>
        <motion.span
          key={current}
          initial={prefersReduced ? false : { y: "75%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={prefersReduced ? undefined : { y: "-75%", opacity: 0 }}
          transition={{ duration: 0.42, ease: SILK_EASE }}
          className="col-start-1 row-start-1 inline-block font-serif italic font-normal text-[var(--accent-primary)] whitespace-nowrap"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
