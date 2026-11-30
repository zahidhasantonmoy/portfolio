"use client";

import React, { useMemo, useState } from "react";
import {
  FiAward,
  FiCheckCircle,
  FiShield,
  FiStar,
  FiBookOpen,
  FiMusic,
  FiCpu,
  FiTrendingUp,
} from "react-icons/fi";
import { useAudio } from "@/hooks/useAudio";

type FilterGroup = "All" | "Certifications" | "Honors & Tech" | "Cultural";

interface Achievement {
  id: string;
  title: string;
  category: string;
  group: Exclude<FilterGroup, "All">;
  location: string;
  certificateStatus: string;
  date: string;
  position: string;
  summary: string;
  featured?: boolean;
  accent?: "primary" | "secondary";
}

const achievements: Achievement[] = [
  {
    id: "kaggle-ml",
    title: "Intro to Machine Learning",
    category: "Data Science",
    group: "Certifications",
    location: "Kaggle",
    certificateStatus: "Verified",
    date: "Nov 2025",
    position: "Completed",
    summary: "Hands-on model validation, decision trees, random forests & ML workflows.",
  },
  {
    id: "tafe-dm",
    title: "Digital Marketing (TAFE)",
    category: "Professional Training",
    group: "Certifications",
    location: "BUBT - TAFE",
    certificateStatus: "Verified",
    date: "Oct 2025",
    position: "Top Performer",
    summary: "Recognized as Top Performer across campaign strategy, SEO & analytics.",
    featured: true,
    accent: "primary",
  },
  {
    id: "google-cyber",
    title: "Cyber Hygiene Training",
    category: "Cybersecurity",
    group: "Certifications",
    location: "Google.org & Asia Foundation",
    certificateStatus: "Verified",
    date: "Aug 2025",
    position: "Certified",
    summary: "Practical digital security, threat mitigation & safe engineering practices.",
  },
  {
    id: "gfg-python",
    title: "Python Course",
    category: "Programming",
    group: "Certifications",
    location: "GeeksforGeeks",
    certificateStatus: "Verified",
    date: "2025",
    position: "Certified",
    summary: "Core Python programming, data structures & problem-solving fundamentals.",
  },
  {
    id: "bubt-se-showcase",
    title: "Project Showcase (SE Mode)",
    category: "University Competition",
    group: "Honors & Tech",
    location: "BUBT (CSE Dept)",
    certificateStatus: "Verified",
    date: "Nov 2024",
    position: "2nd Place",
    summary: "Awarded 2nd place for software architecture and real-world engineering execution.",
    featured: true,
    accent: "secondary",
  },
  {
    id: "bubt-skillxchange",
    title: "Software Development Competition",
    category: "University Competition",
    group: "Honors & Tech",
    location: "BUBT (SkillXchange)",
    certificateStatus: "Verified",
    date: "Nov 2024",
    position: "Participant",
    summary: "Competitive software engineering build under live judging at BUBT.",
  },
  {
    id: "creative-talent",
    title: "Creative Talent Search",
    category: "Science",
    group: "Honors & Tech",
    location: "Govt. of Bangladesh",
    certificateStatus: "Verified",
    date: "Mar 2019",
    position: "Year's Best Talent",
    summary: "National recognition by the Government of Bangladesh for scientific excellence.",
    featured: true,
    accent: "primary",
  },
  {
    id: "folk-song",
    title: "Folk Song Competition",
    category: "Cultural",
    group: "Cultural",
    location: "Dhaka Udyan Govt. College",
    certificateStatus: "Verified",
    date: "2019",
    position: "3rd Place",
    summary: "Inter-college cultural distinction in traditional Bengali folk music.",
  },
  {
    id: "hamd-nat",
    title: "Hamd/Nat Competition",
    category: "Cultural",
    group: "Cultural",
    location: "Dhaka Udyan Govt. College",
    certificateStatus: "Verified",
    date: "2019",
    position: "3rd Place",
    summary: "Placed 3rd in annual college vocal and cultural competition.",
  },
];

const FILTER_TABS: FilterGroup[] = ["All", "Certifications", "Honors & Tech", "Cultural"];

function getCategoryIcon(category: string): React.ComponentType<{ className?: string }> {
  const c = category.toLowerCase();
  if (c.includes("science") && !c.includes("data")) return FiStar;
  if (c.includes("data") || c.includes("programming")) return FiCpu;
  if (c.includes("cyber")) return FiShield;
  if (c.includes("training")) return FiTrendingUp;
  if (c.includes("cultural")) return FiMusic;
  if (c.includes("competition")) return FiAward;
  return FiBookOpen;
}

const Achievements = () => {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("All");
  const [selectedId, setSelectedId] = useState<string>("creative-talent");
  const { playClick } = useAudio();

  const featuredHonors = useMemo(
    () => [
      achievements.find((a) => a.id === "creative-talent")!,
      achievements.find((a) => a.id === "bubt-se-showcase")!,
      achievements.find((a) => a.id === "tafe-dm")!,
    ],
    []
  );

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return achievements;
    return achievements.filter((a) => a.group === activeFilter);
  }, [activeFilter]);

  const getCount = (tab: FilterGroup) =>
    tab === "All"
      ? achievements.length
      : achievements.filter((a) => a.group === tab).length;

  return (
    <section
      id="achievements"
      className="py-24 sm:py-32 border-t border-[var(--border)] relative overflow-x-clip"
      style={{ background: "var(--bg-base)" }}
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[260px] rounded-full blur-[140px] opacity-10"
        style={{
          background: "radial-gradient(circle, var(--accent-secondary), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ═════════════════════════════════════════════════════════════════
            TOP MASTHEAD & FILTER RAIL
           ═════════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="section-eyebrow">05 / Recognition</span>
              <span className="h-px w-12 bg-[var(--border-strong)]" />
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {achievements.length} verified records
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
              Verified credentials &amp;{" "}
              <span className="gradient-text">standout honors.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab);
                    playClick();
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all focus-ring border ${
                    isSelected
                      ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--bg-surface)] border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {tab} <span className="opacity-75 ml-0.5">{getCount(tab)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            TIER 1 — 3 FLAGSHIP DISTINCTION SPOTLIGHT CARDS
           ═════════════════════════════════════════════════════════════════ */}
        {activeFilter === "All" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {featuredHonors.map((honor, idx) => {
              const IconComp = getCategoryIcon(honor.category);
              const isSecondary = honor.accent === "secondary";
              const isSelected = selectedId === honor.id;

              return (
                <button
                  key={honor.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(honor.id);
                    playClick();
                  }}
                  style={{ background: "var(--bg-surface)" }}
                  className={`text-left relative rounded-3xl border p-6 sm:p-7 overflow-hidden transition-all duration-200 flex flex-col justify-between gap-6 shadow-card focus-ring cursor-pointer ${
                    isSelected
                      ? "border-[var(--accent-primary)]/50"
                      : "border-[var(--border)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {/* Soft Corner Aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full blur-[80px] opacity-[0.14]"
                    style={{
                      background: isSecondary
                        ? "radial-gradient(circle, var(--accent-secondary), transparent 70%)"
                        : "radial-gradient(circle, var(--accent-primary), transparent 70%)",
                    }}
                  />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold"
                        style={{
                          background: isSecondary
                            ? "var(--accent-secondary-soft)"
                            : "var(--accent-soft)",
                          color: isSecondary
                            ? "var(--accent-secondary)"
                            : "var(--accent-primary)",
                        }}
                      >
                        <FiAward className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{honor.position}</span>
                      </span>

                      <div
                        className="w-9 h-9 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)]"
                        style={{ background: "var(--bg-base)" }}
                      >
                        <IconComp className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        {String(idx + 1).padStart(2, "0")} · {honor.location}
                      </p>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] mt-1">
                        {honor.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mt-2">
                        {honor.summary}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono">
                    <span className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] font-semibold">
                      <FiCheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{honor.certificateStatus}</span>
                    </span>
                    <span className="text-[var(--text-muted)]">{honor.date}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* ═════════════════════════════════════════════════════════════════
            TIER 2 — COMPLETE VERIFIED CREDENTIALS DOSSIER LEDGER
           ═════════════════════════════════════════════════════════════════ */}
        <div
          className="rounded-3xl border border-[var(--border-strong)] overflow-hidden shadow-card"
          style={{ background: "var(--bg-surface)" }}
        >
          {/* Ledger Column Header (Desktop) */}
          <div
            className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 border-b border-[var(--border)] font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]"
            style={{ background: "var(--bg-surface-elevated)" }}
          >
            <span className="col-span-2">Date</span>
            <span className="col-span-4">Credential / Honor</span>
            <span className="col-span-3">Issuer</span>
            <span className="col-span-1">Domain</span>
            <span className="col-span-2 text-right">Distinction</span>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {filteredItems.map((item) => {
              const IconComp = getCategoryIcon(item.category);
              const isSelected = selectedId === item.id;
              const isTopHonor =
                item.position === "Year's Best Talent" ||
                item.position === "2nd Place" ||
                item.position === "Top Performer";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    playClick();
                  }}
                  style={{
                    background: isSelected ? "var(--bg-base)" : "transparent",
                  }}
                  className={`w-full text-left px-5 sm:px-6 py-4 sm:py-5 transition-colors duration-150 hover:bg-[var(--bg-base)]/60 focus-ring cursor-pointer border-l-[3px] ${
                    isSelected
                      ? "border-l-[var(--accent-primary)]"
                      : "border-l-transparent"
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center">
                    {/* Date + Verified Dot */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-2">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.date}
                      </span>
                      <span className="md:hidden inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-primary)] font-semibold">
                        <FiCheckCircle className="w-3 h-3" aria-hidden="true" />
                        <span>{item.certificateStatus}</span>
                      </span>
                    </div>

                    {/* Title + Icon */}
                    <div className="md:col-span-4 flex items-center gap-3 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center flex-shrink-0 text-[var(--accent-primary)]"
                        style={{ background: "var(--bg-base)" }}
                      >
                        <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-[15px] font-bold text-[var(--text-primary)] truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    {/* Issuer */}
                    <span className="md:col-span-3 text-xs sm:text-sm font-medium text-[var(--text-secondary)] truncate">
                      {item.location}
                    </span>

                    {/* Category */}
                    <span className="md:col-span-1 font-mono text-[11px] text-[var(--text-muted)] hidden md:block truncate">
                      {item.category}
                    </span>

                    {/* Distinction Pill */}
                    <div className="md:col-span-2 flex md:justify-end items-center gap-2 pt-1 md:pt-0">
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-lg ${
                          isTopHonor
                            ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/25"
                            : "bg-[var(--bg-base)] text-[var(--text-secondary)] border border-[var(--border)]"
                        }`}
                      >
                        <FiCheckCircle
                          className={`w-3 h-3 hidden sm:inline ${
                            isTopHonor ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.position}</span>
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
