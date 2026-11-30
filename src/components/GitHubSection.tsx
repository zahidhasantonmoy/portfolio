"use client";

import React, { useEffect, useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiActivity,
  FiZap,
  FiBarChart2,
  FiGrid,
  FiFolder,
  FiCalendar,
} from "react-icons/fi";
import { useAudio } from "@/hooks/useAudio";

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
  lastUpdated?: string;
  source: "live" | "cached" | "fallback";
}

interface WeekSummary {
  weekIndex: number;
  startDate: string;
  endDate: string;
  total: number;
  days: DayContribution[];
}

const PINNED_REPOS = [
  {
    name: "Jerseyvault",
    stack: "React · Supabase",
    accent: "#34D399",
    url: "https://github.com/zahidhasantonmoy/Jerseyvault",
  },
  {
    name: "curious_cart_bd",
    stack: "Next.js · TypeScript",
    accent: "#38BDF8",
    url: "https://github.com/zahidhasantonmoy/curious_cart_bd",
  },
  {
    name: "Flexpath",
    stack: "Flutter · PostgreSQL",
    accent: "#A78BFA",
    url: "https://github.com/zahidhasantonmoy/Flexpath",
  },
  {
    name: "Gold-Price-Predictor",
    stack: "Python · Scikit-learn",
    accent: "#F59E0B",
    url: "https://github.com/zahidhasantonmoy/Gold-Price-Predictor-Machine-Learning-app",
  },
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const LEVEL_STYLES = [
  "bg-[var(--bg-surface-elevated)] border border-[var(--border)]",
  "bg-emerald-500/25 border border-emerald-500/25",
  "bg-emerald-500/50 border border-emerald-500/40",
  "bg-emerald-500/80 border border-emerald-500/60",
  "bg-emerald-500 border border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.35)]",
];

function formatShortDate(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatMonthOnly(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", { month: "short" });
}

function buildBaselineDays(): DayContribution[] {
  return Array.from({ length: 140 }).map((_, i) => ({
    date: "",
    count: i % 5 === 0 ? 5 : i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0,
    level: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0,
  }));
}

const GitHubSection = () => {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"matrix" | "velocity">("matrix");
  const [hoveredDay, setHoveredDay] = useState<DayContribution | null>(null);
  const [hoveredWeek, setHoveredWeek] = useState<WeekSummary | null>(null);
  const { playClick } = useAudio();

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
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadStats();
    return () => {
      isMounted = false;
    };
  }, []);

  const displayContributions: DayContribution[] = useMemo(() => {
    if (stats?.contributions && stats.contributions.length > 0) {
      return stats.contributions.slice(-140);
    }
    return buildBaselineDays();
  }, [stats]);

  const weeks: WeekSummary[] = useMemo(() => {
    const result: WeekSummary[] = [];
    for (let i = 0; i < displayContributions.length; i += 7) {
      const slice = displayContributions.slice(i, i + 7);
      const total = slice.reduce((sum, d) => sum + (d.count || 0), 0);
      result.push({
        weekIndex: Math.floor(i / 7),
        startDate: slice[0]?.date || "",
        endDate: slice[slice.length - 1]?.date || "",
        total,
        days: slice,
      });
    }
    return result;
  }, [displayContributions]);

  const monthMarkers = useMemo(() => {
    let lastMonth = "";
    return weeks.map((w) => {
      const m = formatMonthOnly(w.startDate);
      if (m && m !== lastMonth) {
        lastMonth = m;
        return m;
      }
      return "";
    });
  }, [weeks]);

  const { windowTotal, peakDay, maxWeekTotal, weekdayTotals, peakWeekday } = useMemo(() => {
    let total = 0;
    let peak: DayContribution = { date: "", count: 0, level: 0 };
    const byWeekday = [0, 0, 0, 0, 0, 0, 0];

    displayContributions.forEach((d, idx) => {
      const c = d.count || 0;
      total += c;
      if (c >= peak.count) peak = d;
      const dayOfWeek = d.date ? new Date(`${d.date}T00:00:00`).getDay() : idx % 7;
      if (!Number.isNaN(dayOfWeek) && dayOfWeek >= 0 && dayOfWeek < 7) {
        byWeekday[dayOfWeek] += c;
      }
    });

    const maxWeek = Math.max(1, ...weeks.map((w) => w.total));
    const maxWeekdayVal = Math.max(1, ...byWeekday);
    const peakIdx = byWeekday.indexOf(maxWeekdayVal);

    return {
      windowTotal: total,
      peakDay: peak,
      maxWeekTotal: maxWeek,
      weekdayTotals: byWeekday.map((val, idx) => ({
        day: DAY_LABELS[idx],
        count: val,
        pct: Math.round((val / maxWeekdayVal) * 100),
        isPeak: idx === peakIdx && val > 0,
      })),
      peakWeekday: DAY_LABELS[peakIdx] || "Wed",
    };
  }, [displayContributions, weeks]);

  const consistencyPct = useMemo(() => {
    if (!stats || !stats.totalDays) return 60;
    return Math.min(100, Math.round((stats.activeDays / stats.totalDays) * 100));
  }, [stats]);

  const isLiveSynced = stats?.source === "live" || stats?.source === "cached";

  const kpis = [
    {
      label: "Year Contributions",
      value: stats ? stats.totalContributions.toLocaleString() : "924+",
      sub: "Rolling 12 months",
      highlight: false,
    },
    {
      label: "Active Days",
      value: stats ? String(stats.activeDays) : "218",
      sub: `${consistencyPct}% yearly cadence`,
      highlight: false,
    },
    {
      label: "Longest Streak",
      value: stats ? `${stats.longestStreak}d` : "18d",
      sub: "Consecutive shipping",
      highlight: true,
    },
    {
      label: "Current Streak",
      value: stats ? `${stats.currentStreak}d` : "4d",
      sub: "Active window",
      highlight: false,
    },
  ];

  return (
    <section
      id="github"
      className="py-24 sm:py-32 border-t border-[var(--border)] relative overflow-x-clip"
      style={{ background: "var(--bg-surface)" }}
    >
      {/* Subtle Emerald Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 w-[500px] h-[260px] rounded-full blur-[140px] opacity-10"
        style={{
          background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ═════════════════════════════════════════════════════════════════
            TOP MASTHEAD
           ═════════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="section-eyebrow">04 / Engineering Activity</span>
              <span className="h-px w-12 bg-[var(--border-strong)]" />
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isLiveSynced
                      ? "bg-emerald-500 animate-pulse"
                      : isLoading
                        ? "bg-amber-400 animate-pulse"
                        : "bg-[var(--text-muted)]"
                  }`}
                />
                <span>
                  {isLiveSynced
                    ? "Live GitHub Sync"
                    : isLoading
                      ? "Syncing Telemetry"
                      : "Activity Snapshot"}
                </span>
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
              Consistent shipping &amp;{" "}
              <span className="gradient-text">open-source cadence.</span>
            </h2>
          </div>

          <a
            href="https://github.com/zahidhasantonmoy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost px-4 py-2.5 text-xs self-start lg:self-auto"
          >
            <FaGithub className="w-4 h-4" aria-hidden="true" />
            <span className="font-mono">@zahidhasantonmoy</span>
            <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            TELEMETRY COCKPIT (8-Col Observatory + 4-Col Rhythm & Repos)
           ═════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 8 COLUMNS — Contribution Observatory */}
          <div
            className="lg:col-span-8 rounded-3xl border border-[var(--border-strong)] p-6 sm:p-8 shadow-card flex flex-col justify-between gap-7"
            style={{ background: "var(--bg-base)" }}
          >
            {/* 4-Column Hairline KPI Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[var(--border)] pb-6 gap-y-5">
              {kpis.map((kpi, idx) => (
                <div
                  key={kpi.label}
                  className={`${
                    idx > 0 ? "sm:pl-5 sm:border-l sm:border-[var(--border)]" : "pr-4"
                  } ${idx % 2 === 1 ? "pl-4 border-l border-[var(--border)] sm:pl-5" : "pr-4"}`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    {kpi.label}
                  </p>
                  <p
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                    style={{
                      color: kpi.highlight ? "var(--accent-primary)" : "var(--text-primary)",
                    }}
                  >
                    {kpi.value}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">
                    {kpi.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Controls & Live Inspector Readout */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-h-[28px]">
                <FiActivity
                  className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0"
                  aria-hidden="true"
                />
                {viewMode === "matrix" && hoveredDay && hoveredDay.date ? (
                  <span className="font-mono text-xs text-[var(--text-primary)]">
                    <strong className="text-[var(--accent-primary)]">
                      {hoveredDay.count} contribution{hoveredDay.count === 1 ? "" : "s"}
                    </strong>{" "}
                    on {formatShortDate(hoveredDay.date)}
                  </span>
                ) : viewMode === "velocity" && hoveredWeek ? (
                  <span className="font-mono text-xs text-[var(--text-primary)]">
                    <strong className="text-[var(--accent-primary)]">
                      {hoveredWeek.total} commits
                    </strong>{" "}
                    {hoveredWeek.startDate
                      ? `· week of ${formatShortDate(hoveredWeek.startDate)}`
                      : `· Week ${hoveredWeek.weekIndex + 1}`}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    Last 20 weeks ·{" "}
                    <strong className="text-[var(--text-primary)]">
                      {windowTotal.toLocaleString()}
                    </strong>{" "}
                    contributions tracked
                  </span>
                )}
              </div>

              {/* Mode Switcher: Matrix vs Velocity */}
              <div
                className="inline-flex items-center p-1 rounded-xl border border-[var(--border)] self-start sm:self-auto"
                style={{ background: "var(--bg-surface)" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("matrix");
                    playClick();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition-all ${
                    viewMode === "matrix"
                      ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <FiGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Matrix</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("velocity");
                    playClick();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition-all ${
                    viewMode === "velocity"
                      ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <FiBarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Velocity</span>
                </button>
              </div>
            </div>

            {/* Visualization Stage */}
            {viewMode === "matrix" ? (
              <div className="space-y-4">
                <div className="overflow-x-auto pb-2">
                  <div className="inline-block min-w-[540px] w-full">
                    {/* Month Markers Row */}
                    <div className="flex items-center gap-1.5 pl-9 mb-2">
                      {monthMarkers.map((label, idx) => (
                        <div
                          key={idx}
                          className="flex-1 min-w-[18px] font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          {label}
                        </div>
                      ))}
                    </div>

                    {/* Day Labels + 20x7 Grid */}
                    <div className="flex items-start gap-2.5">
                      <div className="grid grid-rows-7 gap-1.5 text-[10px] font-mono text-[var(--text-muted)] pt-0.5 w-6 flex-shrink-0">
                        <span className="h-[18px] leading-[18px]" />
                        <span className="h-[18px] leading-[18px]">Mon</span>
                        <span className="h-[18px] leading-[18px]" />
                        <span className="h-[18px] leading-[18px]">Wed</span>
                        <span className="h-[18px] leading-[18px]" />
                        <span className="h-[18px] leading-[18px]">Fri</span>
                        <span className="h-[18px] leading-[18px]" />
                      </div>

                      <div className="grid grid-flow-col grid-rows-7 gap-1.5 flex-1">
                        {displayContributions.map((day, i) => {
                          const lvl = Math.max(0, Math.min(4, day.level || 0));
                          return (
                            <button
                              key={`${day.date || "d"}-${i}`}
                              type="button"
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              onFocus={() => setHoveredDay(day)}
                              onBlur={() => setHoveredDay(null)}
                              aria-label={
                                day.date
                                  ? `${day.count} contributions on ${day.date}`
                                  : `Day ${i + 1}: ${day.count} contributions`
                              }
                              className={`w-[18px] h-[18px] sm:w-full sm:max-w-[24px] aspect-square rounded-[4px] transition-transform duration-150 hover:scale-125 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] ${LEVEL_STYLES[lvl]}`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Matrix Footer Legend */}
                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[var(--text-muted)]">
                  <span>Hover or focus any cell to inspect daily commits</span>
                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    {LEVEL_STYLES.map((cls, i) => (
                      <span key={i} className={`w-3 h-3 rounded-[3px] ${cls}`} />
                    ))}
                    <span>More</span>
                  </div>
                </div>
              </div>
            ) : (
              /* 20-Week Commit Velocity Bar Chart */
              <div className="space-y-4">
                <div
                  className="rounded-2xl border border-[var(--border)] p-4 sm:p-5"
                  style={{ background: "var(--bg-surface)" }}
                >
                  <div className="h-44 flex items-end gap-1.5 sm:gap-2">
                    {weeks.map((week) => {
                      const heightPct = Math.max(
                        8,
                        Math.round((week.total / maxWeekTotal) * 100)
                      );
                      const isPeak = week.total === maxWeekTotal && week.total > 0;
                      const isHovered = hoveredWeek?.weekIndex === week.weekIndex;
                      return (
                        <button
                          key={week.weekIndex}
                          type="button"
                          onMouseEnter={() => setHoveredWeek(week)}
                          onMouseLeave={() => setHoveredWeek(null)}
                          onFocus={() => setHoveredWeek(week)}
                          onBlur={() => setHoveredWeek(null)}
                          aria-label={`Week ${week.weekIndex + 1}: ${week.total} commits`}
                          className="flex-1 h-full flex flex-col justify-end group focus:outline-none"
                        >
                          <div
                            style={{
                              height: `${heightPct}%`,
                              background:
                                isPeak || isHovered
                                  ? "var(--accent-primary)"
                                  : "color-mix(in srgb, var(--accent-primary) 42%, var(--bg-surface-elevated))",
                            }}
                            className="w-full rounded-t-md transition-all duration-200 group-hover:brightness-110"
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Week Month Labels */}
                  <div className="flex items-center gap-1.5 sm:gap-2 mt-2.5 pt-2 border-t border-[var(--border)]">
                    {monthMarkers.map((label, idx) => (
                      <span
                        key={idx}
                        className="flex-1 text-center font-mono text-[10px] text-[var(--text-muted)] truncate"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                  <span>20-week commit velocity (hover bars for weekly totals)</span>
                  <span className="text-[var(--accent-primary)] font-semibold">
                    Peak week: {maxWeekTotal} commits
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT 4 COLUMNS — Day-of-Week Cadence + Pinned Public Repos */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Card 1: Day-of-Week Shipping Rhythm */}
            <div
              className="rounded-3xl border border-[var(--border)] p-6 shadow-card space-y-5"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
                    Shipping Rhythm
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mt-0.5">
                    Weekly commit cadence
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] font-mono text-[11px] font-semibold">
                  <FiZap className="w-3 h-3" aria-hidden="true" />
                  <span>{peakWeekday}</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {weekdayTotals.map((row) => (
                  <div key={row.day} className="flex items-center gap-3">
                    <span
                      className={`font-mono text-[11px] w-7 flex-shrink-0 ${
                        row.isPeak
                          ? "text-[var(--accent-primary)] font-bold"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {row.day}
                    </span>
                    <div
                      className="flex-1 h-2 rounded-full overflow-hidden"
                      style={{ background: "var(--bg-surface-elevated)" }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(row.count > 0 ? 10 : 0, row.pct)}%`,
                          background: row.isPeak
                            ? "var(--accent-primary)"
                            : "color-mix(in srgb, var(--accent-primary) 50%, transparent)",
                        }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)] w-7 text-right">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>

              {peakDay.count > 0 && (
                <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                    <FiCalendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Peak Day</span>
                  </span>
                  <span className="text-[var(--text-primary)] font-semibold">
                    {peakDay.count} commits
                    {peakDay.date ? ` · ${formatShortDate(peakDay.date).replace(/, \d{4}$/, "")}` : ""}
                  </span>
                </div>
              )}
            </div>

            {/* Card 2: Pinned Open-Source Repositories */}
            <div
              className="rounded-3xl border border-[var(--border)] p-6 shadow-card flex-1 flex flex-col justify-between gap-4"
              style={{ background: "var(--bg-base)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold">
                    Public Repositories
                  </span>
                  <FiFolder className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {PINNED_REPOS.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ background: repo.accent }}
                          />
                          <span className="font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
                            {repo.name}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-[var(--text-muted)] pl-4 mt-0.5 truncate">
                          {repo.stack}
                        </p>
                      </div>
                      <FiArrowUpRight
                        className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="https://github.com/zahidhasantonmoy?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="pt-3 border-t border-[var(--border)] inline-flex items-center justify-between text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <span>View all public repos</span>
                <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
