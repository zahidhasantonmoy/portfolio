"use client";

import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import type { DayContribution, GitHubStatsResponse } from "@/lib/github-stats";

// 5-shade Ocean spectrum cells (Light & Dark calibrated)
const levelClasses = [
  "bg-[#E2F5FB] dark:bg-[#0B1A54]/70 border border-[#CBEFF8] dark:border-[#0077B6]/20",
  "bg-[#CAF0F8] dark:bg-[#004E7C]",
  "bg-[#90E0EF] dark:bg-[#0077B6]",
  "bg-[#00B4D8] dark:bg-[#00B4D8]",
  "bg-[#03045E] dark:bg-[#CAF0F8]",
];

interface GitHubSectionProps {
  initialStats?: GitHubStatsResponse | null;
}

const GitHubSection = ({ initialStats = null }: GitHubSectionProps) => {
  const [stats, setStats] = useState<GitHubStatsResponse | null>(initialStats);
  const [isLoading, setIsLoading] = useState(!initialStats);
  const [hoveredDay, setHoveredDay] = useState<DayContribution | null>(null);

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

  // Compact 12 weeks (84 days) on < 640px phones so there is zero forced horizontal scroll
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
          className={`w-full aspect-square rounded-[4px] transition-transform duration-150 hover:scale-125 focus:scale-125 focus:outline-none ${levelClasses[level]}`}
        />
      );
    });

  return (
    <section
      id="github"
      className="py-16 sm:py-24 bg-[var(--bg-base)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="ocean-pill mb-3">04 · Open Source Telemetry</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Consistent shipping in public on GitHub.
            </h2>
          </div>

          <a
            href="https://github.com/zahidhasantonmoy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm self-start md:self-auto"
          >
            <FaGithub size={17} aria-hidden="true" />
            <span>@zahidhasantonmoy</span>
            <ArrowTopRightOnSquareIcon className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 4 Metric Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
          {metrics.map((m) => (
            <div key={m.label} className="ocean-card rounded-2xl p-4 sm:p-5">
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
            </div>
          ))}
        </div>

        {/* Contribution Matrix Card */}
        <div className="ocean-card rounded-3xl p-5 sm:p-8">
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

          {/* Mobile: 12-week zero-overflow grid */}
          <div className="sm:hidden grid grid-flow-col grid-rows-7 gap-1.5">
            {renderCells(mobileContributions)}
          </div>

          {/* Tablet/Desktop: Full 24-week grid */}
          <div className="hidden sm:grid grid-flow-col grid-rows-7 gap-1.5">
            {renderCells(allContributions)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
