"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiRefreshCw,
  FiDatabase,
  FiPlus,
  FiSearch,
  FiExternalLink,
  FiEdit2,
} from "react-icons/fi";
import BackupModal from "./BackupModal";

export interface PostAnalyticsItem {
  id: string;
  title_en: string;
  title_bn: string | null;
  slug: string;
  post_type: "blog" | "journal";
  status: "published" | "draft" | "scheduled";
  read_time_min: number;
  views: number;
  likes: number;
  published_at: string | null;
  created_at: string;
  category_name: string | null;
  category_color: string | null;
}

export interface CategoryAnalyticsItem {
  name: string;
  color: string;
  post_count: number;
  total_views: number;
  total_likes: number;
}

export interface RecentMessageItem {
  id: string;
  name: string;
  email: string;
  message: string;
  status: string;
  created_at: string;
}

export interface RecentSubscriberItem {
  id: string;
  email: string;
  status: string;
  subscribed_at: string;
}

export interface AnalyticsProps {
  posts: PostAnalyticsItem[];
  categories: CategoryAnalyticsItem[];
  recentMessages: RecentMessageItem[];
  recentSubscribers: RecentSubscriberItem[];
  totalPublished: number;
  totalDrafts: number;
  totalDevLogs: number;
  totalSubscribers: number;
  unreadMessagesCount: number;
  totalViews: number;
  totalLikes: number;
}

export default function AnalyticsClient({
  posts,
  categories,
  recentMessages,
  recentSubscribers,
  totalPublished,
  totalDrafts,
  totalDevLogs,
  totalSubscribers,
  unreadMessagesCount,
  totalViews,
  totalLikes,
}: AnalyticsProps) {
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"views" | "likes" | "date">("views");
  const [activityTab, setActivityTab] = useState<"messages" | "subscribers">("messages");
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    router.refresh();
    setTimeout(() => setIsRefreshing(false), 700);
  };

  const avgViewsPerPost = totalPublished > 0 ? Math.round(totalViews / totalPublished) : 0;
  const engagementRate = totalViews > 0 ? ((totalLikes / totalViews) * 100).toFixed(1) : "0.0";

  const top5Posts = useMemo(() => {
    return [...posts]
      .filter((p) => p.status === "published")
      .sort((a, b) => b.views - a.views)
      .slice(0, 5);
  }, [posts]);

  const maxViews = useMemo(() => Math.max(1, ...top5Posts.map((p) => p.views)), [top5Posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return posts
      .filter((p) => {
        if (!q) return true;
        return (
          p.title_en.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          (p.category_name || "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === "views") return b.views - a.views;
        if (sortBy === "likes") return b.likes - a.likes;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      })
      .slice(0, 12);
  }, [posts, searchQuery, sortBy]);

  const metrics = [
    { label: "Total Views", value: totalViews.toLocaleString(), sub: `~${avgViewsPerPost} avg / article` },
    { label: "Total Claps", value: totalLikes.toLocaleString(), sub: `${engagementRate}% engagement` },
    { label: "Published", value: String(totalPublished), sub: `${totalDrafts} drafts · ${totalDevLogs} logs` },
    { label: "Subscribers", value: String(totalSubscribers), sub: `${unreadMessagesCount} unread messages` },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Studio Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Studio / Telemetry</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Command Overview
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={handleRefresh} className="btn-ghost px-3 py-2 text-xs font-mono">
            <FiRefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>Sync</span>
          </button>
          <button type="button" onClick={() => setIsBackupModalOpen(true)} className="btn-ghost px-3 py-2 text-xs font-mono">
            <FiDatabase className="w-3.5 h-3.5" />
            <span>Backup</span>
          </button>
          <Link href="/admin/posts/new" className="btn-primary px-4 py-2 text-xs">
            <FiPlus className="w-3.5 h-3.5" />
            <span>New Article</span>
          </Link>
        </div>
      </header>

      {/* Hairline-Divided Telemetry Strip (Zero repetitive boxed cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[var(--border)] pb-7">
        {metrics.map((m, idx) => (
          <div
            key={m.label}
            className={`py-2 ${idx % 2 === 1 ? "pl-5 border-l border-[var(--border)]" : "pr-5"} ${
              idx >= 2 ? "mt-4 pt-4 border-t lg:mt-0 lg:pt-2 lg:border-t-0 lg:border-l lg:pl-6 border-[var(--border)]" : ""
            }`}
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {m.label}
            </p>
            <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mt-1">
              {m.value}
            </p>
            <p className="font-mono text-[11px] text-[var(--accent-primary)] mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* Asymmetrical 8 / 4 Analytical Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols — Top Articles + Performance Table */}
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Top Performing Articles
              </h2>
              <Link href="/admin/posts" className="font-mono text-xs text-[var(--accent-primary)] hover:underline">
                All posts &rarr;
              </Link>
            </div>

            {top5Posts.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] py-6 border-y border-[var(--border)]">
                No published articles yet.
              </p>
            ) : (
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {top5Posts.map((post) => {
                  const pct = Math.max(6, Math.round((post.views / maxViews) * 100));
                  return (
                    <div key={post.id} className="py-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate"
                        >
                          {post.title_en}
                        </Link>
                        <span className="font-mono text-xs text-[var(--text-secondary)] whitespace-nowrap">
                          {post.views.toLocaleString()} views
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${pct}%`,
                            background: "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Content Performance Ledger */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Article Ledger
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <FiSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter..."
                    className="input-field pl-8 py-1.5 text-xs w-44 sm:w-52"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "views" | "likes" | "date")}
                  aria-label="Sort posts"
                  className="input-field py-1.5 text-xs w-auto font-mono"
                >
                  <option value="views">Views</option>
                  <option value="likes">Likes</option>
                  <option value="date">Newest</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr className="border-b border-[var(--border)] text-left font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="px-5 py-3">Article</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="px-3 py-3">Views</th>
                    <th className="px-3 py-3">Likes</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {filteredPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-[var(--bg-surface-elevated)]/50 transition-colors">
                      <td className="px-5 py-3 max-w-xs">
                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">{post.title_en}</p>
                        <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">/blog/{post.slug}</p>
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`font-mono text-[11px] capitalize ${
                            post.status === "published"
                              ? "text-[var(--accent-primary)] font-semibold"
                              : post.status === "scheduled"
                                ? "text-[var(--accent-secondary)]"
                                : "text-[var(--text-muted)]"
                          }`}
                        >
                          ● {post.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {post.views.toLocaleString()}
                      </td>
                      <td className="px-3 py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {post.likes.toLocaleString()}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            aria-label={`View ${post.title_en}`}
                            className="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          >
                            <FiExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/admin/posts/${post.id}/edit`}
                            aria-label={`Edit ${post.title_en}`}
                            className="p-1.5 rounded-md text-[var(--accent-primary)] hover:bg-[var(--accent-soft)]"
                          >
                            <FiEdit2 className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right 4 Cols — Live Audience Stream & Categories */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)] mb-4">
              <div className="flex items-center gap-3 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setActivityTab("messages")}
                  className={
                    activityTab === "messages"
                      ? "text-[var(--accent-primary)] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }
                >
                  Inbox ({unreadMessagesCount})
                </button>
                <span className="text-[var(--border-strong)]">/</span>
                <button
                  type="button"
                  onClick={() => setActivityTab("subscribers")}
                  className={
                    activityTab === "subscribers"
                      ? "text-[var(--accent-primary)] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }
                >
                  Subscribers
                </button>
              </div>
              <Link
                href={activityTab === "messages" ? "/admin/messages" : "/admin/subscribers"}
                className="font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
              >
                Open &rarr;
              </Link>
            </div>

            <div className="divide-y divide-[var(--border)] max-h-[360px] overflow-y-auto">
              {activityTab === "messages" ? (
                recentMessages.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)] py-6 text-center">No recent messages.</p>
                ) : (
                  recentMessages.map((msg) => (
                    <div key={msg.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                          {msg.name}
                        </span>
                        {msg.status === "unread" && (
                          <span className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{msg.message}</p>
                      <p className="font-mono text-[10px] text-[var(--text-muted)] mt-1">{msg.email}</p>
                    </div>
                  ))
                )
              ) : recentSubscribers.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] py-6 text-center">No subscribers yet.</p>
              ) : (
                recentSubscribers.map((sub) => (
                  <div key={sub.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-primary)] truncate">{sub.email}</span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)] whitespace-nowrap">
                      {new Date(sub.subscribed_at).toLocaleDateString("en-BD")}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {categories.length > 0 && (
            <div className="space-y-3 pt-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Categories Breakdown
              </p>
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {categories.map((cat) => (
                  <div key={cat.name} className="py-2.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">{cat.post_count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      <BackupModal isOpen={isBackupModalOpen} onClose={() => setIsBackupModalOpen(false)} />
    </div>
  );
}
