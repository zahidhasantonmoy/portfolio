"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowRightIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useAudio } from "@/hooks/useAudio";

const SPRING_TAP = { type: "spring", stiffness: 420, damping: 26 } as const;

export default function HeroActionRow() {
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();
  const [copied, setCopied] = useState(false);

  const handleOpenResume = () => {
    playClick();
    window.dispatchEvent(new CustomEvent("open-resume-drawer"));
  };

  const handleCopyEmail = () => {
    playClick();
    navigator.clipboard
      ?.writeText("zahidhasantonmoy.dev@gmail.com")
      .then(() => {
        setCopied(true);
        toast.success("Email copied to clipboard");
        window.setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => {
        window.location.href = "mailto:zahidhasantonmoy.dev@gmail.com";
      });
  };

  return (
    <div className="space-y-4 pt-1">
      {/* Primary & Secondary Sculpted Pill CTAs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <motion.a
          href="#projects"
          onClick={() => playClick()}
          onMouseEnter={() => playHover()}
          whileHover={prefersReduced ? undefined : { y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={SPRING_TAP}
          className="group ocean-btn-sheen inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-[#111827] via-[#0B2C4A] to-[#0077B6] dark:from-[#0077B6] dark:via-[#0096C7] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] font-display font-bold text-sm sm:text-base shadow-[0_10px_28px_-8px_rgba(0,119,182,0.45)] hover:shadow-[0_14px_34px_-8px_rgba(0,119,182,0.6)] transition-shadow focus-ring cursor-pointer"
        >
          <span>Explore Work</span>
          <ArrowRightIcon
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.a>

        <motion.button
          type="button"
          onClick={handleOpenResume}
          onMouseEnter={() => playHover()}
          whileHover={prefersReduced ? undefined : { y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={SPRING_TAP}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] font-display font-bold text-sm sm:text-base shadow-editorial-sm transition-colors focus-ring cursor-pointer"
        >
          <DocumentTextIcon
            className="w-4 h-4 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span>Get Resume</span>
        </motion.button>
      </div>

      {/* High-Trust Direct Connect Strip */}
      <div className="flex flex-wrap items-center gap-2">
        <a
          href="https://github.com/zahidhasantonmoy"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => playHover()}
          aria-label="GitHub profile"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shadow-editorial-sm transition-colors focus-ring cursor-pointer"
        >
          <FaGithub size={15} className="text-[var(--accent-primary)]" aria-hidden="true" />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/zahidhasantonmoy/"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => playHover()}
          aria-label="LinkedIn profile"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shadow-editorial-sm transition-colors focus-ring cursor-pointer"
        >
          <FaLinkedin size={15} className="text-[var(--accent-primary)]" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>

        <motion.button
          type="button"
          onClick={handleCopyEmail}
          onMouseEnter={() => playHover()}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          aria-label="Copy email address"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shadow-editorial-sm transition-colors focus-ring cursor-pointer"
        >
          {copied ? (
            <motion.span
              key="check"
              initial={prefersReduced ? false : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
              className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] font-semibold"
            >
              <CheckIcon className="w-4 h-4" aria-hidden="true" />
              <span>Email Copied</span>
            </motion.span>
          ) : (
            <>
              <EnvelopeIcon
                className="w-4 h-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>Copy Email</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
