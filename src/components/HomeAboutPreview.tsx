"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, MapPinIcon, LanguageIcon, AcademicCapIcon } from "@heroicons/react/24/outline";
import { education } from "@/data/education";
import ResumeTriggerButton from "./ResumeTriggerButton";

const SKILL_BARS = [
  { label: "Full-Stack Engineering (Next.js / MERN)", level: 95 },
  { label: "AI Agents & Workflow Automation", level: 90 },
  { label: "Data Analytics & Machine Learning", level: 88 },
  { label: "Digital Growth & Technical SEO", level: 85 },
] as const;

const STATS = [
  { value: "9+", label: "Shipped Projects" },
  { value: "4", label: "Core Domains" },
  { value: "2nd", label: "BUBT Showcase '24" },
  { value: "EN / বাং", label: "Bilingual Delivery" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HomeAboutPreview() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[var(--bg-surface-soft)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Secondary Portrait + Floating Subtle Badges */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
              <div className="aspect-[4/4.4] rounded-3xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-lg">
                <img
                  src="/images/optimized/portrait-cafe.webp"
                  alt="Zahid Hasan Tonmoy working at a cafe"
                  width={640}
                  height={704}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="hidden sm:flex items-center gap-2 absolute top-5 -right-5 px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-md text-xs font-semibold text-[var(--text-primary)]">
                <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Dhaka · Remote</span>
              </div>

              <div className="hidden sm:flex items-center gap-2 absolute bottom-5 -left-5 px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-md text-xs font-semibold text-[var(--text-primary)]">
                <LanguageIcon className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>EN / বাংলা</span>
              </div>
            </div>
          </div>

          {/* Right: Bio + 4 Animated Cobalt Skill Bars + CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                About Me
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Builder by craft,{" "}
                <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                  analyst by instinct.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                I&apos;m Zahid Hasan Tonmoy, a B.Sc CSE student at BUBT based in Dhaka. I combine full-stack engineering, AI automation, data analytics, and digital marketing so products are cleanly built, measurable, and ready to grow.
              </p>
            </div>

            {/* DevPort-style Animated Skill Proficiency Bars */}
            <div className="space-y-4 pt-1">
              {SKILL_BARS.map((skill, idx) => (
                <div key={skill.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
                    <span className="text-[var(--text-primary)]">{skill.label}</span>
                    <span className="font-mono text-[var(--accent-primary)] font-semibold">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[var(--bg-surface)] border border-[var(--border)] overflow-hidden">
                    <motion.div
                      initial={prefersReduced ? { width: `${skill.level}%` } : { width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.8, delay: idx * 0.08, ease: EASE }}
                      className="h-full rounded-full bg-gradient-to-r from-[#0077B6] to-[#38BDF8]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ResumeTriggerButton
                label="Download CV"
                className="btn-primary rounded-full text-sm px-6 py-2.5 cursor-pointer"
              />
              <Link
                href="/about"
                className="btn-ghost rounded-full text-sm px-5 py-2.5 group"
              >
                <span>More About Me</span>
                <ArrowRightIcon
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Education Strip */}
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[var(--bg-tint)] text-[var(--accent-primary)] flex items-center justify-center">
                <AcademicCapIcon className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Education
              </h3>
            </div>
            <Link
              href="/about#education"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent-primary)] hover:underline group"
            >
              <span>Full details</span>
              <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {education.map((item) => (
              <div
                key={item.degree}
                className="p-4 rounded-xl bg-[var(--bg-surface-soft)] border border-[var(--border)] space-y-1"
              >
                <p className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                  {item.period} · {item.grade}
                </p>
                <p className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
                  {item.degree}
                </p>
                <p className="text-xs text-[var(--text-muted)]">{item.institution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* DevPort 4-Stat Counter Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] text-center"
            >
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--accent-primary)]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
