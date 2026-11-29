"use client";

import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

interface DayContribution {
  date: string;
  count: number;
  level: number;
}

interface GitHubStats {
  totalContributions: number;
  activeDays: number;
  totalDays: number;
  longestStreak: number;
  currentStreak: number;
  contributions: DayContribution[];
  source: "live" | "cached" | "fallback";
}

const levelColors = [
  "bg-[var(--bg-surface-elevated)]",
  "bg-emerald-500/20",
  "bg-emerald-500/45",
  "bg-emerald-500/75",
  "bg-emerald-400",
];

const GitHubSection = () => {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [hoveredDay, setHoveredDay] = useState<DayContribution | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadStats() {
      try {
        const res = await fetch("/api/github-stats");
        if (res.ok) {
          const data = await res.json();
          if (isMounted) setStats(data);
        }
      } catch (err) {
        console.warn("Failed to fetch live GitHub stats:", err);
      }
    }
    loadStats();
    return () => {
      isMounted = false;
    };
  }, []);

  const displayContributions: DayContribution[] =
    stats?.contributions && stats.contributions.length > 0
      ? stats.contributions.slice(-140)
      : Array.from({ length: 140 }).map((_, i) => ({
          date: "",
          count: i % 4 === 0 ? 3 : i % 3 === 0 ? 1 : 0,
          level: i % 4 === 0 ? 2 : i % 3 === 0 ? 1 : 0,
        }));

  const metrics = [
    { label: "Total Contributions", value: stats ? stats.totalContributions.toLocaleString() : "924+" },
    { label: "Active Days", value: stats ? String(stats.activeDays) : "218" },
    { label: "Longest Streak", value: stats ? `${stats.longestStreak}d` : "18d" },
    { label: "Current Streak", value: stats ? `${stats.currentStreak}d` : "4d" },
  ];

  return (
    <section
      id="github"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: "var(--bg-base)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="section-eyebrow mb-3">04 / Engineering Activity</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Open-source &amp; commit cadence
            </h2>
          </div>
          <a
            href="https://github.com/zahidhasantonmoy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <FaGithub className="w-4 h-4" aria-hidden="true" />
            <span>@zahidhasantonmoy</span>
            <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Hairline-Divided Telemetry Strip (Zero Card Boxes!) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--border)] mb-8">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`py-5 sm:py-6 ${idx % 2 === 1 ? "pl-6 border-l border-[var(--border)]" : "pr-6"} ${
                idx >= 2 ? "border-t lg:border-t-0 lg:border-l border-[var(--border)] lg:pl-6" : ""
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                {m.label}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* Framed Contribution Matrix */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono text-[var(--text-secondary)]">
              {hoveredDay && hoveredDay.date
                ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? "" : "s"} · ${new Date(hoveredDay.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
                : "Hover any cell to inspect daily activity"}
            </span>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
              <span>Less</span>
              {levelColors.map((cls, i) => (
                <span key={i} className={`w-3 h-3 rounded-[3px] ${cls}`} />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[540px]">
              {displayContributions.map((day, i) => {
                const lvl = Math.max(0, Math.min(4, day.level || 0));
                return (
                  <button
                    key={i}
                    type="button"
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    aria-label={day.date ? `${day.count} contributions on ${day.date}` : `Day ${i + 1}`}
                    className={`w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-[3px] transition-transform duration-150 hover:scale-125 ${levelColors[lvl]}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
