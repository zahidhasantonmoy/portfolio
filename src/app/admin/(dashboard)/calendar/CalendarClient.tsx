"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiPlus,
  FiClock,
  FiEdit2,
  FiBookOpen,
  FiExternalLink,
  FiX,
  FiShare2,
  FiZap,
} from "react-icons/fi";

export interface CalendarEventItem {
  id: string;
  title: string;
  date: string;
  type: "blog" | "journal" | "social";
  status: "published" | "scheduled" | "draft";
  slug?: string;
  coverImage?: string | null;
  mood?: string | null;
}

export default function CalendarClient({
  initialEvents,
}: {
  initialEvents: CalendarEventItem[];
}) {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDayEvents, setSelectedDayEvents] = useState<{
    dateStr: string;
    events: CalendarEventItem[];
  } | null>(null);

  const prevMonth = () =>
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () =>
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const goToToday = () => setCurrentDate(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const calendarDays = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevMonthLastDate = new Date(year, month, 0).getDate();

    const days: {
      date: Date;
      isCurrentMonth: boolean;
      isToday: boolean;
      dateKey: string;
    }[] = [];

    const todayStr = new Date().toISOString().slice(0, 10);

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthLastDate - i);
      const key = d.toISOString().slice(0, 10);
      days.push({ date: d, isCurrentMonth: false, isToday: key === todayStr, dateKey: key });
    }

    for (let i = 1; i <= lastDate; i++) {
      const d = new Date(year, month, i);
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
      days.push({ date: d, isCurrentMonth: true, isToday: key === todayStr, dateKey: key });
    }

    const totalCells = Math.ceil(days.length / 7) * 7;
    const remaining = totalCells - days.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(year, month + 1, i);
      const key = d.toISOString().slice(0, 10);
      days.push({ date: d, isCurrentMonth: false, isToday: key === todayStr, dateKey: key });
    }

    return days;
  }, [year, month]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEventItem[]>();
    for (const ev of initialEvents) {
      const key = ev.date.slice(0, 10);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(ev);
    }
    return map;
  }, [initialEvents]);

  const scheduledQueue = useMemo(() => {
    const now = Date.now();
    return initialEvents
      .filter((ev) => ev.status === "scheduled" && new Date(ev.date).getTime() > now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [initialEvents]);

  const weeklyStats = useMemo(() => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - dayOfWeek);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const thisWeekEvents = initialEvents.filter((ev) => {
      const t = new Date(ev.date).getTime();
      return t >= startOfWeek.getTime() && t <= endOfWeek.getTime() && ev.status === "published";
    });

    const blogsPublished = thisWeekEvents.filter((ev) => ev.type === "blog").length;
    const logsPublished = thisWeekEvents.filter((ev) => ev.type === "journal").length;

    const blogTarget = 2;
    const logTarget = 3;

    return {
      blogsPublished,
      blogTarget,
      blogProgress: Math.min(100, Math.round((blogsPublished / blogTarget) * 100)),
      logsPublished,
      logTarget,
      logProgress: Math.min(100, Math.round((logsPublished / logTarget) * 100)),
    };
  }, [initialEvents]);

  return (
    <div className="max-w-7xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="section-eyebrow">Publishing / Schedule</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Cadence Active</span>
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Content Calendar
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Plan technical articles, dev journal logs, and scheduled releases across every week.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/social" className="btn-ghost px-3.5 py-2 text-xs">
            <FiShare2 className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Social</span>
          </Link>
          <Link href="/admin/journal/new" className="btn-ghost px-3.5 py-2 text-xs">
            <FiBookOpen className="w-3.5 h-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
            <span>Dev Log</span>
          </Link>
          <Link href="/admin/posts/new" className="btn-primary px-4 py-2 text-xs">
            <FiPlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Schedule / Write Post</span>
          </Link>
        </div>
      </div>

      {/* Weekly Goals & Scheduled Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Weekly Targets */}
        <div
          className="lg:col-span-2 rounded-2xl border border-[var(--border)] p-5 sm:p-6 shadow-card space-y-4"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-[11px] uppercase tracking-wider font-bold text-[var(--text-muted)] flex items-center gap-1.5">
              <FiZap className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Weekly Publishing Targets</span>
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Resets every Sunday
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className="rounded-xl border border-[var(--border)] p-4 space-y-2.5"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-primary)]">Blog Articles</span>
                <span className="font-mono font-bold text-[var(--accent-primary)]">
                  {weeklyStats.blogsPublished} / {weeklyStats.blogTarget} ({weeklyStats.blogProgress}%)
                </span>
              </div>
              <div
                className="w-full rounded-full h-2 overflow-hidden"
                style={{ background: "var(--bg-surface-elevated)" }}
              >
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${weeklyStats.blogProgress}%`,
                    background: "var(--accent-primary)",
                  }}
                />
              </div>
              <p className="text-[11px] text-[var(--text-secondary)]">
                {weeklyStats.blogsPublished >= weeklyStats.blogTarget
                  ? "Weekly article goal achieved."
                  : `${weeklyStats.blogTarget - weeklyStats.blogsPublished} more article to hit weekly target.`}
              </p>
            </div>

            <div
              className="rounded-xl border border-[var(--border)] p-4 space-y-2.5"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-primary)]">Dev Journal Logs</span>
                <span className="font-mono font-bold text-[var(--accent-secondary)]">
                  {weeklyStats.logsPublished} / {weeklyStats.logTarget} ({weeklyStats.logProgress}%)
                </span>
              </div>
              <div
                className="w-full rounded-full h-2 overflow-hidden"
                style={{ background: "var(--bg-surface-elevated)" }}
              >
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${weeklyStats.logProgress}%`,
                    background: "var(--accent-secondary)",
                  }}
                />
              </div>
              <p className="text-[11px] text-[var(--text-secondary)]">
                {weeklyStats.logsPublished >= weeklyStats.logTarget
                  ? "Weekly dev journal streak unlocked."
                  : `${weeklyStats.logTarget - weeklyStats.logsPublished} more dev log this week.`}
              </p>
            </div>
          </div>
        </div>

        {/* Scheduled Queue */}
        <div
          className="rounded-2xl border border-[var(--border)] p-5 sm:p-6 shadow-card flex flex-col justify-between gap-3"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-[11px] uppercase tracking-wider font-bold text-[var(--text-muted)] flex items-center gap-1.5">
              <FiClock className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Scheduled Queue ({scheduledQueue.length})</span>
            </h2>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
              Auto-Publish
            </span>
          </div>

          {scheduledQueue.length === 0 ? (
            <div className="py-5 text-center space-y-2">
              <p className="text-xs text-[var(--text-muted)]">No scheduled posts in queue.</p>
              <Link
                href="/admin/posts/new"
                className="inline-block font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                + Schedule a draft &rarr;
              </Link>
            </div>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {scheduledQueue.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border)] p-3 flex items-center justify-between gap-3"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      {item.title}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--accent-primary)] mt-0.5">
                      {new Date(item.date).toLocaleDateString([], { month: "short", day: "numeric" })}{" "}
                      · {new Date(item.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <Link
                    href={`/admin/posts/${item.id.replace("post-", "")}/edit`}
                    className="p-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors flex-shrink-0"
                    title="Edit or Reschedule"
                  >
                    <FiEdit2 className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Calendar Stage */}
      <div
        className="rounded-2xl border border-[var(--border-strong)] p-5 sm:p-6 shadow-card space-y-4"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {monthName}
            </h2>
            <button
              type="button"
              onClick={goToToday}
              className="btn-ghost px-3 py-1 text-xs font-mono"
            >
              Today
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous Month"
              className="w-9 h-9 rounded-xl border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              style={{ background: "var(--bg-base)" }}
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next Month"
              className="w-9 h-9 rounded-xl border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              style={{ background: "var(--bg-base)" }}
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[var(--text-secondary)] pt-2 border-t border-[var(--border)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            Published Blog
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            Scheduled
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            Draft
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-secondary)]" />
            Dev Journal
          </span>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] py-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        {/* Day Cells */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {calendarDays.map((dayObj, idx) => {
            const dayEvents = eventsByDate.get(dayObj.dateKey) || [];
            const hasScheduled = dayEvents.some((e) => e.status === "scheduled");

            return (
              <div
                key={idx}
                onClick={() => {
                  if (dayEvents.length > 0) {
                    setSelectedDayEvents({ dateStr: dayObj.dateKey, events: dayEvents });
                  } else {
                    router.push(`/admin/posts/new?scheduleDate=${dayObj.dateKey}T10:00`);
                  }
                }}
                style={{
                  background: dayObj.isToday ? "var(--accent-soft)" : "var(--bg-base)",
                }}
                className={`min-h-[88px] sm:min-h-[112px] p-2 rounded-xl border flex flex-col justify-between cursor-pointer transition-all group ${
                  dayObj.isToday
                    ? "border-[var(--accent-primary)]/60"
                    : dayObj.isCurrentMonth
                      ? "border-[var(--border)] hover:border-[var(--border-strong)]"
                      : "border-[var(--border)] opacity-45 hover:opacity-80"
                } ${hasScheduled ? "ring-1 ring-sky-500/40" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold w-6 h-6 rounded-lg flex items-center justify-center ${
                      dayObj.isToday
                        ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                        : dayObj.isCurrentMonth
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)]"
                    }`}
                  >
                    {dayObj.date.getDate()}
                  </span>
                  <FiPlus className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[var(--accent-primary)] transition-opacity" />
                </div>

                <div className="space-y-1 mt-1.5 flex-1 overflow-hidden">
                  {dayEvents.slice(0, 2).map((ev) => {
                    let pillStyle = "bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]";
                    if (ev.type === "journal")
                      pillStyle =
                        "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] border border-[var(--accent-secondary)]/30";
                    else if (ev.status === "published")
                      pillStyle =
                        "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30";
                    else if (ev.status === "scheduled")
                      pillStyle =
                        "bg-sky-500/15 text-sky-500 border border-sky-500/35 font-semibold";
                    else if (ev.status === "draft")
                      pillStyle =
                        "bg-amber-500/15 text-amber-500 border border-amber-500/30";

                    return (
                      <div
                        key={ev.id}
                        className={`text-[10px] font-medium px-1.5 py-0.5 rounded truncate ${pillStyle}`}
                        title={ev.title}
                      >
                        {ev.title}
                      </div>
                    );
                  })}

                  {dayEvents.length > 2 && (
                    <div className="font-mono text-[9px] text-[var(--text-muted)] px-1">
                      +{dayEvents.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Modal */}
      {selectedDayEvents && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDayEvents(null)}
        >
          <div
            className="rounded-3xl border border-[var(--border-strong)] max-w-lg w-full p-6 space-y-4 shadow-2xl"
            style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <FiCalendar className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>
                    {new Date(selectedDayEvents.dateStr + "T00:00:00").toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
                  {selectedDayEvents.events.length} entry(s) on this date
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDayEvents(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center"
                style={{ background: "var(--bg-base)" }}
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto">
              {selectedDayEvents.events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-[var(--border)] p-4 space-y-2"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${
                        ev.status === "published"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : ev.status === "scheduled"
                            ? "bg-sky-500/15 text-sky-500"
                            : "bg-amber-500/15 text-amber-500"
                      }`}
                    >
                      {ev.status} · {ev.type}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {new Date(ev.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {ev.title}
                  </h4>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs font-mono">
                    {ev.type === "blog" && ev.slug && ev.status === "published" ? (
                      <Link
                        href={`/blog/${ev.slug}`}
                        target="_blank"
                        className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                      >
                        <span>View Live</span>
                        <FiExternalLink className="w-3 h-3" />
                      </Link>
                    ) : (
                      <span className="text-[var(--text-muted)] text-[11px]">Internal Entry</span>
                    )}

                    <Link
                      href={
                        ev.type === "journal"
                          ? `/journal/${ev.date.slice(0, 10)}`
                          : `/admin/posts/${ev.id.replace("post-", "")}/edit`
                      }
                      className="text-[var(--accent-primary)] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <span>Edit Entry</span>
                      <FiEdit2 className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/admin/posts/new?scheduleDate=${selectedDayEvents.dateStr}T10:00`}
                className="btn-primary px-4 py-2 text-xs"
              >
                <FiPlus className="w-3.5 h-3.5" />
                <span>Schedule Post for Date</span>
              </Link>
              <button
                type="button"
                onClick={() => setSelectedDayEvents(null)}
                className="btn-ghost px-4 py-2 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
