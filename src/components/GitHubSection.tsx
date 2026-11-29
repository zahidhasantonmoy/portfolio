"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiActivity, FiCalendar, FiZap, FiTrendingUp } from "react-icons/fi";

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
  "bg-blue-500/25",
  "bg-blue-500/50",
  "bg-cyan-500/75",
  "bg-cyan-400",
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

  const metricCards = [
    {
      label: "Total Contributions",
      value: stats ? stats.totalContributions.toLocaleString() : "924+",
      icon: FiActivity,
    },
    {
      label: "Active Days",
      value: stats ? String(stats.activeDays) : "218",
      icon: FiCalendar,
    },
    {
      label: "Longest Streak",
      value: stats ? `${stats.longestStreak} Days` : "18 Days",
      icon: FiTrendingUp,
    },
    {
      label: "Current Streak",
      value: stats ? `${stats.currentStreak} Days` : "4 Days",
      icon: FiZap,
    },
  ];

  return (
    <section
      id="github"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="section-eyebrow mb-4">
            <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
            Live GitHub Sync
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Coding <span className="gradient-text">Activity</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Real-time contribution frequency and commit consistency from{" "}
            <a
              href="https://github.com/zahidhasantonmoy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-primary)] hover:underline font-medium"
            >
              @zahidhasantonmoy
            </a>
            .
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metricCards.map(({ label, value, icon: Icon }) => (
            <div key={label} className="surface-card rounded-2xl p-5 bg-[var(--bg-base)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[var(--text-muted)]">{label}</span>
                <Icon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Contribution Matrix */}
        <div className="surface-card rounded-2xl p-5 sm:p-7 bg-[var(--bg-base)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {hoveredDay && hoveredDay.date
                ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? "" : "s"} on ${new Date(hoveredDay.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
                : "Hover a cell to inspect daily commits"}
            </span>
            <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
              <span>Less</span>
              {levelColors.map((cls, i) => (
                <span key={i} className={`w-3 h-3 rounded-sm ${cls}`} />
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
                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[4px] transition-transform duration-150 hover:scale-125 ${levelColors[lvl]}`}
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
