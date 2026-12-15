"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGraduationCap, FaAward, FaLightbulb } from "react-icons/fa";
import { useAudio } from "@/hooks/useAudio";

type TimelineFilter = "All" | "Education" | "Awards";

const SILK_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_PILL = { type: "spring", stiffness: 420, damping: 32 } as const;

const timelineEvents = [
  {
    date: "Ongoing",
    title: "BSc in Computer Science & Engineering",
    institution: "Bangladesh University of Business and Technology (BUBT)",
    description:
      "Pursuing undergraduate engineering studies focused on AI, Machine Learning, and Full-Stack Software Architecture while shipping real-world systems.",
    icon: FaGraduationCap,
    tag: "Education",
    group: "Education" as const,
  },
  {
    date: "2025",
    title: "Digital Marketing — Top Performer",
    institution: "BUBT - TAFE",
    description:
      "Recognized as Top Performer in comprehensive Digital Marketing, technical SEO, and analytics strategy certification.",
    icon: FaLightbulb,
    tag: "Certification",
    group: "Awards" as const,
  },
  {
    date: "2024",
    title: "2nd Position in Project Showcase",
    institution: "BUBT Brainstorming Week (CSE Dept)",
    description:
      "Awarded 2nd place for software engineering execution, architecture quality, and live demonstration.",
    icon: FaAward,
    tag: "Award",
    group: "Awards" as const,
  },
  {
    date: "2019",
    title: "Higher Secondary Certificate (HSC) — GPA 5.00",
    institution: "Dhaka Udyan Government College",
    description:
      "Completed higher secondary education in Science with a perfect GPA 5.00, building strong quantitative foundations.",
    icon: FaGraduationCap,
    tag: "Education",
    group: "Education" as const,
  },
  {
    date: "2019",
    title: "Best Talent of the Year",
    institution: "Creative Talent Search · Govt. of Bangladesh",
    description:
      "Honored nationally for creativity, analytical capability, and scientific curiosity.",
    icon: FaAward,
    tag: "Award",
    group: "Awards" as const,
  },
  {
    date: "2017",
    title: "Secondary School Certificate (SSC) — GPA 4.78",
    institution: "Moharkaya High School",
    description:
      "Completed secondary studies where my early interest in software and problem-solving began.",
    icon: FaGraduationCap,
    tag: "Education",
    group: "Education" as const,
  },
];

const FILTERS: TimelineFilter[] = ["All", "Education", "Awards"];

const TimelineSection = () => {
  const [filter, setFilter] = useState<TimelineFilter>("All");
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const visibleEvents =
    filter === "All"
      ? timelineEvents
      : timelineEvents.filter((event) => event.group === filter);

  return (
    <section
      id="timeline"
      className="py-20 sm:py-24 bg-[var(--bg-surface-soft)] border-y border-[var(--border)] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: SILK_EASE }}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
          >
            05
          </span>
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
                05 · Journey &amp; Education
              </span>
              <span className="h-[1px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)]">
              Academic foundations &amp;{" "}
              <span className="font-serif italic font-normal text-[2.2rem] sm:text-[2.8rem] lg:text-[3.05rem] text-[var(--accent-primary)]">
                key milestones.
              </span>
            </h2>
          </div>

          {/* Interactive All | Education | Awards Spring Pill Filter */}
          <div
            role="tablist"
            aria-label="Filter journey milestones"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm self-start md:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playClick();
                    setFilter(item);
                  }}
                  onMouseEnter={() => playHover()}
                  className={`relative min-h-[38px] px-4 rounded-full text-xs font-semibold transition-colors focus-ring cursor-pointer ${
                    active
                      ? "text-[#FAF9F6] dark:text-[#0C0E14]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="timelineFilterPill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="relative">
          {/* Editorial Vertical Hairline */}
          <div
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-[#0077B6] via-[#D1CDC0] to-transparent dark:via-[#343A4E]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {visibleEvents.map((event, idx) => {
              const Icon = event.icon;
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={`${event.title}-${event.date}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.44, delay: prefersReduced ? 0 : idx * 0.05, ease: SILK_EASE }}
                  className={`relative flex items-start md:items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Milestone Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] flex items-center justify-center shadow-editorial-sm ring-4 ring-[var(--bg-surface-soft)] z-10">
                    <Icon size={15} aria-hidden="true" />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                      isEven ? "md:pr-4" : "md:pl-4"
                    }`}
                  >
                    <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-md p-6 transition-all duration-200 hover:-translate-y-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--bg-tint)] text-[var(--accent-primary)] border border-[var(--border)]">
                          {event.date}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                          {event.tag}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-1">
                        {event.title}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent-primary)] mb-2.5">
                        {event.institution}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
