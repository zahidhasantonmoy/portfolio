"use client";

import React, { useMemo, useState } from "react";
import {
  FiBookOpen,
  FiAward,
  FiCheckCircle,
  FiMapPin,
  FiCalendar,
} from "react-icons/fi";
import { useAudio } from "@/hooks/useAudio";

type TimelineFilter = "All" | "Education" | "Award" | "Certification";

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  institution: string;
  description: string;
  type: Exclude<TimelineFilter, "All">;
  highlight: string;
  active?: boolean;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: "bubt-bsc",
    date: "Ongoing",
    title: "B.Sc in Computer Science & Engineering",
    institution: "Bangladesh University of Business and Technology (BUBT)",
    description:
      "Undergraduate studies focused on AI, Machine Learning, and Software Engineering — actively building and shipping real-world projects.",
    type: "Education",
    highlight: "In Progress",
    active: true,
  },
  {
    id: "tafe-dm",
    date: "2025",
    title: "Digital Marketing — Top Performer",
    institution: "BUBT - TAFE",
    description:
      "Recognized as Top Performer in the comprehensive Digital Marketing professional certification program.",
    type: "Certification",
    highlight: "Top Performer",
  },
  {
    id: "bubt-showcase",
    date: "2024",
    title: "2nd Position in Project Showcase",
    institution: "Brainstorming Week · BUBT CSE Dept",
    description:
      "Awarded 2nd place for technical innovation and real-world problem solving in software engineering.",
    type: "Award",
    highlight: "2nd Place",
  },
  {
    id: "hsc-science",
    date: "2019",
    title: "Higher Secondary Certificate (HSC)",
    institution: "Dhaka Udyan Government College",
    description:
      "Graduated in Science with a perfect GPA 5.00, establishing strong foundations in mathematics and physics.",
    type: "Education",
    highlight: "GPA 5.00",
  },
  {
    id: "creative-talent",
    date: "2019",
    title: "Best Talent of the Year",
    institution: "Creative Talent Search · Govt. of Bangladesh",
    description:
      "Honored nationally for creativity, science acumen, and analytical problem-solving.",
    type: "Award",
    highlight: "National Honor",
  },
  {
    id: "ssc-science",
    date: "2017",
    title: "Secondary School Certificate (SSC)",
    institution: "Moharkaya High School",
    description:
      "Completed secondary education where my interest in software, programming, and systems first took root.",
    type: "Education",
    highlight: "GPA 4.78",
  },
];

const FILTERS: TimelineFilter[] = ["All", "Education", "Award", "Certification"];

function getTypeIcon(type: TimelineEvent["type"]): React.ComponentType<{ className?: string }> {
  if (type === "Award") return FiAward;
  if (type === "Certification") return FiCheckCircle;
  return FiBookOpen;
}

const TimelineSection = () => {
  const [activeFilter, setActiveFilter] = useState<TimelineFilter>("All");
  const [focusedId, setFocusedId] = useState<string>("bubt-bsc");
  const { playClick } = useAudio();

  const filteredEvents = useMemo(() => {
    if (activeFilter === "All") return timelineEvents;
    return timelineEvents.filter((e) => e.type === activeFilter);
  }, [activeFilter]);

  const getCount = (f: TimelineFilter) =>
    f === "All"
      ? timelineEvents.length
      : timelineEvents.filter((e) => e.type === f).length;

  return (
    <section
      id="timeline"
      className="py-24 sm:py-32 border-t border-[var(--border)] relative overflow-x-clip"
      style={{ background: "var(--bg-surface)" }}
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[260px] rounded-full blur-[140px] opacity-10"
        style={{
          background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* ═════════════════════════════════════════════════════════════
              LEFT 5 COLUMNS — Sticky Narrative Anchor & Academic Snapshot
             ═════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="section-eyebrow">06 / Timeline</span>
                <span className="h-px w-12 bg-[var(--border-strong)]" />
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  2017 — Present
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
                Academic roots &amp;{" "}
                <span className="gradient-text">key milestones.</span>
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                From foundational science in Dhaka to undergraduate CSE research in AI, machine
                learning, and full-stack software engineering.
              </p>
            </div>

            {/* Interactive Milestone Type Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => {
                      setActiveFilter(filter);
                      playClick();
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all focus-ring border ${
                      isSelected
                        ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-base)] border-[var(--border)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {filter} <span className="opacity-75 ml-0.5">{getCount(filter)}</span>
                  </button>
                );
              })}
            </div>

            {/* Compact Academic Record Card */}
            <div
              className="rounded-3xl border border-[var(--border-strong)] p-6 shadow-card space-y-4"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Academic Record</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <FiMapPin className="w-3 h-3" aria-hidden="true" />
                  <span>Dhaka, BD</span>
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      B.Sc in CSE
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      BUBT · AI, ML &amp; Software Engineering
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] flex-shrink-0">
                    Ongoing
                  </span>
                </div>

                <div className="h-px bg-[var(--border)]" />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      HSC · Science
                    </p>
                    <p className="font-display text-xl font-bold text-[var(--text-primary)] mt-0.5">
                      GPA 5.00
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">
                      Dhaka Udyan Govt. College
                    </p>
                  </div>

                  <div className="pl-4 border-l border-[var(--border)]">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      SSC · Science
                    </p>
                    <p className="font-display text-xl font-bold text-[var(--text-primary)] mt-0.5">
                      GPA 4.78
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">
                      Moharkaya High School
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ═════════════════════════════════════════════════════════════
              RIGHT 7 COLUMNS — Illuminated Chronological Spine
             ═════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Architectural Rail */}
            <div
              aria-hidden="true"
              className="absolute left-[15px] sm:left-[19px] top-6 bottom-6 w-px"
              style={{
                background:
                  "linear-gradient(180deg, var(--accent-primary) 0%, var(--border-strong) 35%, var(--border) 100%)",
              }}
            />

            <div className="space-y-5">
              {filteredEvents.map((event) => {
                const TypeIcon = getTypeIcon(event.type);
                const isFocused = focusedId === event.id;
                const isSecondary = event.type === "Award";

                return (
                  <div key={event.id} className="relative pl-11 sm:pl-14">
                    {/* Precision Timeline Node */}
                    <div className="absolute left-[6px] sm:left-[10px] top-7 flex items-center justify-center">
                      {event.active && (
                        <span className="absolute w-6 h-6 rounded-full bg-emerald-500/25 animate-ping" />
                      )}
                      <span
                        className={`relative w-[19px] h-[19px] rounded-full border-2 flex items-center justify-center transition-colors ${
                          event.active || isFocused
                            ? "border-[var(--accent-primary)] bg-[var(--bg-base)]"
                            : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            event.active
                              ? "bg-[var(--accent-primary)]"
                              : isFocused
                                ? isSecondary
                                  ? "bg-[var(--accent-secondary)]"
                                  : "bg-[var(--accent-primary)]"
                                : "bg-[var(--text-muted)]"
                          }`}
                        />
                      </span>
                    </div>

                    {/* Milestone Chapter Card */}
                    <button
                      type="button"
                      onClick={() => {
                        setFocusedId(event.id);
                        playClick();
                      }}
                      onMouseEnter={() => setFocusedId(event.id)}
                      style={{ background: "var(--bg-base)" }}
                      className={`w-full text-left rounded-3xl border p-5 sm:p-6 transition-all duration-200 shadow-card focus-ring cursor-pointer ${
                        event.active || isFocused
                          ? "border-[var(--accent-primary)]/45"
                          : "border-[var(--border)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {/* Top Meta Row: Date · Type · Highlight */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold ${
                              event.active
                                ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                                : "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border)]"
                            }`}
                          >
                            <FiCalendar className="w-3 h-3" aria-hidden="true" />
                            <span>{event.date}</span>
                          </span>

                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase tracking-wider bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border)]">
                            <TypeIcon className="w-3 h-3" aria-hidden="true" />
                            <span>{event.type}</span>
                          </span>
                        </div>

                        <span
                          className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-md"
                          style={{
                            background: isSecondary
                              ? "var(--accent-secondary-soft)"
                              : "var(--accent-soft)",
                            color: isSecondary
                              ? "var(--accent-secondary)"
                              : "var(--accent-primary)",
                          }}
                        >
                          {event.highlight}
                        </span>
                      </div>

                      {/* Title & Institution */}
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                        {event.title}
                      </h3>
                      <p
                        className="text-xs sm:text-sm font-semibold mt-1"
                        style={{
                          color: isSecondary
                            ? "var(--accent-secondary)"
                            : "var(--accent-primary)",
                        }}
                      >
                        {event.institution}
                      </p>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mt-3">
                        {event.description}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
