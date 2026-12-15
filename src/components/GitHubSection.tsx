"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import type { DayContribution, GitHubStatsResponse } from "@/lib/github-stats";

// Warm Stone → Cobalt → Deep Ink 5-shade spectrum (Light & Dark calibrated)
const levelClasses = [
  "bg-[#F3F1EB] dark:bg-[#1B2030] border border-[#E5E2D9] dark:border-[#232735]",
  "bg-[#D0EAF5] dark:bg-[#0D3354]",
  "bg-[#7DD3FC] dark:bg-[#0077B6]",
  "bg-[#0077B6] dark:bg-[#38BDF8]",
  "bg-[#111827] dark:bg-[#FAF9F6]",
];

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

interface GitHubSectionProps {
  initialStats?: GitHubStatsResponse | null;
}

const GitHubSection = ({ initialStats = null }: GitHubSectionProps) => {
  const [stats, setStats] = useState<GitHubStatsResponse | null>(initialStats);
  const [isLoading, setIsLoading] = useState(!initialStats);
  const [hoveredDay, setHoveredDay] = useState<DayContribution | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (initialStats) return;
    let isMounted = true;
    async function loadStats() {
      try {
        const res = await fetch("/api/github-stats");
        if (res.ok) {
          const data = await res.json();
          if (isMounted) setStats(data);
        }
      } catch {
        // Fallback stats rendered gracefully
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadStats();
    return () => {
      isMounted = false;
    };
  }, [initialStats]);

  const allContributions: DayContribution[] =
    stats?.contributions && stats.contributions.length > 0
      ? stats.contributions.slice(-168)
      : Array.from({ length: 168 }).map((_, i) => ({
          date: `Day ${i + 1}`,
          count: i % 5 === 0 ? 4 : i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0,
          level: i % 5 === 0 ? 4 : i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0,
        }));

  const mobileContributions = allContributions.slice(-84);

  const metrics = [
    {
      label: "Total Contributions",
      value: stats ? stats.totalContributions.toLocaleString() : "924+",
      sub: "Past 12 months",
    },
    {
      label: "Active Coding Days",
      value: stats ? `${stats.activeDays}` : "218",
      sub: "of 365 days",
    },
    {
      label: "Longest Streak",
      value: stats ? `${stats.longestStreak}d` : "18d",
      sub: "Consecutive commits",
    },
    {
      label: "Current Streak",
      value: stats ? `${stats.currentStreak}d` : "4d",
      sub: stats?.source === "live" || stats?.source === "cached" ? "Synced from GitHub" : "Recent telemetry",
    },
  ];

  const renderCells = (items: DayContribution[]) =>
    items.map((item, idx) => {
      const level = Math.min(4, Math.max(0, item.level || 0));
      return (
        <button
          key={`${item.date}-${idx}`}
          type="button"
          onMouseEnter={() => setHoveredDay(item)}
          onFocus={() => setHoveredDay(item)}
          onMouseLeave={() => setHoveredDay(null)}
          aria-label={`${item.count} commits on ${item.date}`}
          className={`w-full aspect-square rounded-[4px] transition-transform duration-150 hover:scale-125 focus:scale-125 focus:outline-none cursor-pointer ${levelClasses[level]}`}
        />
      );
    });

  return (
    <section
      id="github"
      className="py-16 sm:py-24 bg-[var(--bg-base)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: SILK_EASE }}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
          >
            04
          </span>
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
                04 · Open Source Telemetry
              </span>
              <span className="h-[1px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)]">
              Consistent shipping{" "}
              <span className="font-serif italic font-normal text-[2.25rem] sm:text-[2.85rem] lg:text-[3.1rem] text-[var(--accent-primary)]">
                in public.
              </span>
            </h2>
          </div>

          <a
            href="https://github.com/zahidhasantonmoy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] shadow-editorial-sm transition-colors self-start md:self-auto"
          >
            <FaGithub size={16} aria-hidden="true" />
            <span>@zahidhasantonmoy</span>
            <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>

        {/* 4 Metric Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: prefersReduced ? 0 : idx * 0.05, ease: SILK_EASE }}
              className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm p-4 sm:p-5 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                {m.label}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                {isLoading ? (
                  <span className="inline-block w-16 h-8 rounded-lg bg-[var(--bg-surface-soft)] animate-pulse" />
                ) : (
                  m.value
                )}
              </p>
              <p className="text-xs text-[var(--accent-primary)] font-medium mt-1">
                {m.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Contribution Matrix Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: SILK_EASE }}
          className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm p-5 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                Recent Commit Cadence{" "}
                <span className="sm:hidden">(12 Weeks)</span>
                <span className="hidden sm:inline">(24 Weeks)</span>
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {hoveredDay
                  ? `${hoveredDay.count} commit${hoveredDay.count === 1 ? "" : "s"} · ${
                      hoveredDay.date.startsWith("Day")
                        ? hoveredDay.date
                        : new Date(hoveredDay.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                    }`
                  : "Tap or hover any cell to inspect daily commit frequency."}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
              <span>Less</span>
              <div className="flex items-center gap-1">
                {levelClasses.map((cls, idx) => (
                  <span key={idx} className={`w-3.5 h-3.5 rounded-[4px] ${cls}`} />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>

          <div className="sm:hidden grid grid-flow-col grid-rows-7 gap-1.5">
            {renderCells(mobileContributions)}
          </div>

          <div className="hidden sm:grid grid-flow-col grid-rows-7 gap-1.5">
            {renderCells(allContributions)}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubSection;
