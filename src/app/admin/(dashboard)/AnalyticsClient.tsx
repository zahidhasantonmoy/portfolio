"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiEye,
  FiHeart,
  FiFileText,
  FiUsers,
  FiMessageSquare,
  FiRefreshCw,
  FiDatabase,
  FiPlus,
  FiSearch,
  FiExternalLink,
  FiEdit2,
  FiTrendingUp,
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

  const maxViews = useMemo(
    () => Math.max(1, ...top5Posts.map((p) => p.views)),
    [top5Posts]
  );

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

  const kpiCards = [
    {
      label: "Total Views",
      value: totalViews.toLocaleString(),
      sub: `~${avgViewsPerPost} avg / post`,
      icon: FiEye,
      accent: "text-blue-500 bg-blue-500/10",
    },
    {
      label: "Total Likes",
      value: totalLikes.toLocaleString(),
      sub: `${engagementRate}% engagement`,
      icon: FiHeart,
      accent: "text-rose-500 bg-rose-500/10",
    },
    {
      label: "Published Posts",
      value: String(totalPublished),
      sub: `${totalDrafts} drafts · ${totalDevLogs} logs`,
      icon: FiFileText,
      accent: "text-cyan-500 bg-cyan-500/10",
    },
    {
      label: "Subscribers",
      value: String(totalSubscribers),
      sub: `${unreadMessagesCount} unread messages`,
      icon: FiUsers,
      accent: "text-emerald-500 bg-emerald-500/10",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Dashboard Overview
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Real-time portfolio &amp; blog performance analytics
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefresh}
            className="btn-ghost px-3.5 py-2 text-xs"
          >
            <FiRefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={() => setIsBackupModalOpen(true)}
            className="btn-ghost px-3.5 py-2 text-xs"
          >
            <FiDatabase className="w-3.5 h-3.5" />
            <span>Backup</span>
          </button>
          <Link href="/admin/posts/new" className="btn-primary px-4 py-2 text-xs">
            <FiPlus className="w-3.5 h-3.5" />
            <span>New Post</span>
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map(({ label, value, sub, icon: Icon, accent }) => (
          <div key={label} className="surface-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[var(--text-muted)]">{label}</span>
              <span className={`w-9 h-9 rounded-xl inline-flex items-center justify-center ${accent}`}>
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              {value}
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Charts + Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Performing Posts */}
        <div className="lg:col-span-7 surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <FiTrendingUp className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[var(--text-primary)]">Top Performing Articles</h2>
            </div>
            <Link href="/admin/posts" className="text-xs font-medium text-[var(--accent-primary)] hover:underline">
              View all &rarr;
            </Link>
          </div>

          {top5Posts.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)] py-8 text-center">No published posts yet.</p>
          ) : (
            <div className="space-y-4">
              {top5Posts.map((post) => {
                const pct = Math.max(8, Math.round((post.views / maxViews) * 100));
                return (
                  <div key={post.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate"
                      >
                        {post.title_en}
                      </Link>
                      <span className="text-xs font-mono text-[var(--text-secondary)] whitespace-nowrap">
                        {post.views.toLocaleString()} views
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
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

          {/* Category Breakdown */}
          {categories.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[var(--border)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)]"
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span>{cat.name}</span>
                    <span className="font-mono text-[var(--text-muted)]">({cat.post_count})</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity (Messages / Subscribers) */}
        <div className="lg:col-span-5 surface-card rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setActivityTab("messages")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activityTab === "messages"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Messages ({unreadMessagesCount})
              </button>
              <button
                type="button"
                onClick={() => setActivityTab("subscribers")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activityTab === "subscribers"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Subscribers
              </button>
            </div>
            <Link
              href={activityTab === "messages" ? "/admin/messages" : "/admin/subscribers"}
              className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
            >
              Manage &rarr;
            </Link>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-[340px]">
            {activityTab === "messages" ? (
              recentMessages.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)] py-8 text-center">No recent messages.</p>
              ) : (
                recentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-base)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                        {msg.name}
                      </span>
                      {msg.status === "unread" && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{msg.message}</p>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1.5">{msg.email}</p>
                  </div>
                ))
              )
            ) : recentSubscribers.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] py-8 text-center">No subscribers yet.</p>
            ) : (
              recentSubscribers.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-base)] flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-medium text-[var(--text-primary)] truncate">{sub.email}</span>
                  <span className="text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                    {new Date(sub.subscribed_at).toLocaleDateString("en-BD")}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Content Performance Table */}
      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Content Performance</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <FiSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter articles..."
                className="input-field pl-8 py-1.5 text-xs w-48 sm:w-56"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "views" | "likes" | "date")}
              aria-label="Sort posts by"
              className="input-field py-1.5 text-xs w-auto"
            >
              <option value="views">Sort: Views</option>
              <option value="likes">Sort: Likes</option>
              <option value="date">Sort: Newest</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-surface-elevated)]/60">
                <th className="text-left px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Article</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Status</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Views</th>
                <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Likes</th>
                <th className="text-right px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-[var(--bg-surface-hover)]/40 transition-colors">
                  <td className="px-6 py-3.5 max-w-md">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">{post.title_en}</p>
                    <p className="text-xs font-mono text-[var(--text-muted)] truncate">/blog/{post.slug}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize border ${
                        post.status === "published"
                          ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                          : post.status === "scheduled"
                            ? "bg-blue-500/10 text-blue-500 border-blue-500/30"
                            : "bg-amber-500/10 text-amber-500 border-amber-500/30"
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-sm font-mono text-[var(--text-secondary)]">
                    {post.views.toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-mono text-[var(--text-secondary)]">
                    {post.likes.toLocaleString()}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        aria-label={`View ${post.title_en}`}
                        className="p-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <FiExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        aria-label={`Edit ${post.title_en}`}
                        className="p-1.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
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
      </div>

      <BackupModal isOpen={isBackupModalOpen} onClose={() => setIsBackupModalOpen(false)} />
    </div>
  );
}
