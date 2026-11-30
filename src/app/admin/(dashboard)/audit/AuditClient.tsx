"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  FiSearch,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertTriangle,
  FiXCircle,
  FiExternalLink,
  FiEdit2,
  FiLink,
} from "react-icons/fi";
import type { LinkCheckResult } from "@/app/api/admin/audit/links/route";

export interface PostAuditItem {
  id: string;
  title_en: string;
  title_bn: string;
  slug: string;
  excerpt_en: string;
  content_en: string;
  content_bn: string;
  cover_image_url: string;
  published_at: string | null;
  updated_at: string;
  post_type: string;
  status: string;
}

export interface ProjectAuditItem {
  id: string;
  title: string;
  description: string;
  live_url: string;
  github_url: string;
  image_url: string;
  tech_stack: string;
  created_at: string;
}

export default function AuditClient({
  initialPosts,
  initialProjects,
}: {
  initialPosts: PostAuditItem[];
  initialProjects: ProjectAuditItem[];
}) {
  const [activeTab, setActiveTab] = useState<"seo" | "links" | "projects">("seo");
  const [scanningLinks, setScanningLinks] = useState(false);
  const [linkResults, setLinkResults] = useState<LinkCheckResult[]>([]);
  const [linkFilter, setLinkFilter] = useState<"all" | "broken" | "ok">("all");
  const [seoFilter, setSeoFilter] = useState<"all" | "issues_only">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [customTestUrl, setCustomTestUrl] = useState("");
  const [testingCustomUrl, setTestingCustomUrl] = useState(false);

  const handleScanLinks = async () => {
    setScanningLinks(true);
    const toastId = toast.loading("Crawling articles & projects for broken links...");
    try {
      const res = await fetch("/api/admin/audit/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Scan failed");

      setLinkResults(data.results || []);
      if (data.brokenCount > 0) {
        toast.error(`Found ${data.brokenCount} broken or unreachable links!`, { id: toastId });
      } else {
        toast.success(`All ${data.totalScanned} links verified healthy!`, { id: toastId });
      }
      setActiveTab("links");
    } catch (err: any) {
      toast.error(err.message || "Failed to scan links", { id: toastId });
    } finally {
      setScanningLinks(false);
    }
  };

  const handleTestCustomUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTestUrl.trim()) return;
    setTestingCustomUrl(true);
    try {
      const res = await fetch("/api/admin/audit/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          urls: [
            {
              url: customTestUrl.trim(),
              sourceType: "post",
              sourceId: "custom",
              sourceTitle: "Manual Test",
              linkText: "Custom URL",
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Check failed");

      if (data.results && data.results.length > 0) {
        const r = data.results[0];
        setLinkResults((prev) => [r, ...prev]);
        if (r.ok) {
          toast.success(`Healthy! HTTP ${r.status} (${r.latencyMs}ms)`);
        } else {
          toast.error(`Broken / Error: ${r.error || "Unreachable"}`);
        }
        setCustomTestUrl("");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to test URL");
    } finally {
      setTestingCustomUrl(false);
    }
  };

  const analyzedPosts = useMemo(() => {
    const sixMonthsAgo = Date.now() - 1000 * 60 * 60 * 24 * 180;

    return initialPosts.map((post) => {
      const issues: { type: "error" | "warning"; message: string }[] = [];

      const titleLen = post.title_en.trim().length;
      if (titleLen === 0) issues.push({ type: "error", message: "Missing English Title" });
      else if (titleLen < 30)
        issues.push({ type: "warning", message: `Title too short (${titleLen} chars, ideal: 40-70)` });
      else if (titleLen > 75)
        issues.push({ type: "warning", message: `Title too long (${titleLen} chars, may truncate in SERP)` });

      const descLen = (post.excerpt_en || "").trim().length;
      if (descLen === 0)
        issues.push({ type: "error", message: "Missing Meta Description / Excerpt" });
      else if (descLen < 100)
        issues.push({
          type: "warning",
          message: `Description too short (${descLen} chars, ideal: 120-165)`,
        });

      if (!post.cover_image_url || !post.cover_image_url.trim()) {
        issues.push({ type: "warning", message: "Missing Cover / OG Image" });
      }

      if (
        !post.title_bn ||
        !post.title_bn.trim() ||
        !post.content_bn ||
        post.content_bn.trim().length < 20
      ) {
        issues.push({ type: "warning", message: "Missing Bengali (বাংলা) Translation" });
      }

      const lastUpdate = new Date(post.updated_at || post.published_at || "").getTime();
      if (lastUpdate && lastUpdate < sixMonthsAgo && post.status === "published") {
        issues.push({
          type: "warning",
          message: "Stale Content (>6 months old, review for freshness)",
        });
      }

      const score = Math.max(
        20,
        100 -
          issues.filter((i) => i.type === "error").length * 30 -
          issues.filter((i) => i.type === "warning").length * 15
      );

      return { ...post, issues, score, hasIssues: issues.length > 0 };
    });
  }, [initialPosts]);

  const healthStats = useMemo(() => {
    const totalPosts = analyzedPosts.length;
    const cleanPosts = analyzedPosts.filter((p) => !p.hasIssues).length;
    const brokenLinks = linkResults.filter((l) => !l.ok).length;
    const missingCovers = analyzedPosts.filter((p) => !p.cover_image_url).length;
    const missingTranslations = analyzedPosts.filter((p) => !p.title_bn || !p.content_bn).length;

    const postQualityAvg =
      totalPosts > 0
        ? Math.round(analyzedPosts.reduce((acc, p) => acc + p.score, 0) / totalPosts)
        : 100;
    const overallScore = Math.max(10, Math.min(100, postQualityAvg - brokenLinks * 5));

    return {
      overallScore,
      totalPosts,
      cleanPosts,
      brokenLinks,
      missingCovers,
      missingTranslations,
      scannedLinksCount: linkResults.length,
    };
  }, [analyzedPosts, linkResults]);

  const filteredPosts = useMemo(() => {
    return analyzedPosts.filter((post) => {
      if (seoFilter === "issues_only" && !post.hasIssues) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return post.title_en.toLowerCase().includes(q) || post.slug.toLowerCase().includes(q);
      }
      return true;
    });
  }, [analyzedPosts, seoFilter, searchQuery]);

  const filteredLinks = useMemo(() => {
    return linkResults.filter((l) => {
      if (linkFilter === "broken" && l.ok) return false;
      if (linkFilter === "ok" && !l.ok) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return l.url.toLowerCase().includes(q) || l.sourceTitle.toLowerCase().includes(q);
      }
      return true;
    });
  }, [linkResults, linkFilter, searchQuery]);

  return (
    <div className="max-w-7xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="section-eyebrow">Overview / Diagnostics</span>
            <span
              className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                healthStats.overallScore >= 85
                  ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/35"
                  : healthStats.overallScore >= 70
                    ? "bg-amber-500/15 text-amber-500 border-amber-500/35"
                    : "bg-rose-500/15 text-rose-500 border-rose-500/35"
              }`}
            >
              {healthStats.overallScore}/100 Health Score
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            SEO &amp; Broken Link Audit
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Automated crawler checking external links, snippet readability, localization, and media coverage.
          </p>
        </div>

        <button
          type="button"
          onClick={handleScanLinks}
          disabled={scanningLinks}
          className="btn-primary px-4 py-2.5 text-xs self-start lg:self-auto disabled:opacity-50"
        >
          <FiRefreshCw className={`w-3.5 h-3.5 ${scanningLinks ? "animate-spin" : ""}`} />
          <span>{scanningLinks ? "Scanning All Links..." : "Run Full Link Crawler"}</span>
        </button>
      </div>

      {/* Diagnostic KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          {
            label: "Broken Links",
            value: String(healthStats.brokenLinks),
            sub:
              healthStats.scannedLinksCount > 0
                ? `of ${healthStats.scannedLinksCount} checked`
                : "Not scanned yet",
            color: healthStats.brokenLinks > 0 ? "#F43F5E" : "var(--accent-primary)",
          },
          {
            label: "SEO Clean Posts",
            value: `${healthStats.cleanPosts} / ${healthStats.totalPosts}`,
            sub: "Zero checklist issues",
            color: "var(--accent-primary)",
          },
          {
            label: "Missing Covers",
            value: String(healthStats.missingCovers),
            sub: "Social OG thumbnails",
            color: healthStats.missingCovers > 0 ? "#F59E0B" : "var(--text-primary)",
          },
          {
            label: "Missing বাংলা",
            value: String(healthStats.missingTranslations),
            sub: "Bilingual coverage",
            color:
              healthStats.missingTranslations > 0
                ? "var(--accent-secondary)"
                : "var(--text-primary)",
          },
          {
            label: "DB Projects",
            value: String(initialProjects.length),
            sub: "Tracked entries",
            color: "var(--text-primary)",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-[var(--border)] p-4 shadow-card space-y-1"
            style={{ background: "var(--bg-surface)" }}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {kpi.label}
            </p>
            <p className="font-display text-2xl font-bold" style={{ color: kpi.color }}>
              {kpi.value}
            </p>
            <p className="text-[11px] text-[var(--text-secondary)]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Single URL Tester */}
      <form
        onSubmit={handleTestCustomUrl}
        className="rounded-2xl border border-[var(--border)] p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shadow-card"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-secondary)] flex-shrink-0">
          <FiLink className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Quick URL Test:</span>
        </div>
        <input
          type="url"
          required
          value={customTestUrl}
          onChange={(e) => setCustomTestUrl(e.target.value)}
          placeholder="https://example.com or https://github.com/..."
          className="input-field font-mono text-xs flex-1 py-2"
        />
        <button
          type="submit"
          disabled={testingCustomUrl}
          className="btn-ghost px-4 py-2 text-xs flex-shrink-0 disabled:opacity-50"
        >
          {testingCustomUrl ? "Testing..." : "Test URL"}
        </button>
      </form>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "seo", label: `Blog SEO (${analyzedPosts.length})` },
              {
                key: "links",
                label: `Scanned Links (${linkResults.length})`,
                badge: healthStats.brokenLinks,
              },
              { key: "projects", label: `Projects (${initialProjects.length})` },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-xs border transition-all ${
                  active
                    ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{tab.label}</span>
                {"badge" in tab && tab.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-bold">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] w-3.5 h-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title or URL..."
            className="input-field pl-9 py-2 text-xs"
          />
        </div>
      </div>

      {/* Tab 1: Blog SEO */}
      {activeTab === "seo" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => setSeoFilter("all")}
              className={`px-3 py-1.5 rounded-lg border transition-colors ${
                seoFilter === "all"
                  ? "bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-primary)] font-semibold"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              All Articles ({analyzedPosts.length})
            </button>
            <button
              type="button"
              onClick={() => setSeoFilter("issues_only")}
              className={`px-3 py-1.5 rounded-lg border transition-colors ${
                seoFilter === "issues_only"
                  ? "bg-amber-500/15 border-amber-500/35 text-amber-500 font-semibold"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              Needs Attention ({analyzedPosts.filter((p) => p.hasIssues).length})
            </button>
          </div>

          <div className="space-y-3">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl border border-[var(--border)] p-5 shadow-card space-y-3"
                style={{ background: "var(--bg-surface)" }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          post.score >= 80
                            ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                            : post.score >= 60
                              ? "bg-amber-500/15 text-amber-500 border-amber-500/30"
                              : "bg-rose-500/15 text-rose-500 border-rose-500/30"
                        }`}
                      >
                        {post.score}% Score
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)] truncate">
                        /{post.slug}
                      </span>
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {post.title_en}
                    </h3>
                  </div>

                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="btn-primary px-3.5 py-1.5 text-xs self-start sm:self-auto flex-shrink-0"
                  >
                    <FiEdit2 className="w-3.5 h-3.5" />
                    <span>Fix in Editor</span>
                  </Link>
                </div>

                {post.issues.length === 0 ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2 rounded-xl">
                    <FiCheckCircle className="w-4 h-4 flex-shrink-0" />
                    <span>All SEO checks passed — optimal title, meta description &amp; localization.</span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {post.issues.map((issue, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-2 text-xs px-3.5 py-2 rounded-xl border ${
                          issue.type === "error"
                            ? "bg-rose-500/10 border-rose-500/30 text-rose-500"
                            : "bg-amber-500/10 border-amber-500/30 text-amber-500"
                        }`}
                      >
                        {issue.type === "error" ? (
                          <FiXCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        ) : (
                          <FiAlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                        )}
                        <span>{issue.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Scanned Links */}
      {activeTab === "links" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            {(
              [
                { key: "all", label: `All (${linkResults.length})` },
                { key: "broken", label: `Broken (${linkResults.filter((l) => !l.ok).length})` },
                { key: "ok", label: `Healthy (${linkResults.filter((l) => l.ok).length})` },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setLinkFilter(f.key)}
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  linkFilter === f.key
                    ? "bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-primary)] font-semibold"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {linkResults.length === 0 ? (
            <div
              className="py-16 text-center rounded-2xl border border-dashed border-[var(--border-strong)] space-y-3"
              style={{ background: "var(--bg-surface)" }}
            >
              <FiLink className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                No links crawled yet
              </h3>
              <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                Run the crawler to verify every external GitHub, live demo, and article citation link.
              </p>
              <button
                type="button"
                onClick={handleScanLinks}
                disabled={scanningLinks}
                className="btn-primary px-4 py-2 text-xs"
              >
                Start Link Crawler
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredLinks.map((l, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                    l.ok ? "border-[var(--border)]" : "border-rose-500/40"
                  }`}
                  style={{ background: "var(--bg-surface)" }}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          l.ok
                            ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                            : "bg-rose-500/15 text-rose-500 border-rose-500/30"
                        }`}
                      >
                        {l.status > 0 ? `HTTP ${l.status}` : "FAILED"}
                      </span>
                      <span className="text-[var(--text-secondary)] font-medium truncate">
                        Source: {l.sourceTitle}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {l.latencyMs}ms
                      </span>
                    </div>

                    <p className="font-mono text-xs text-[var(--text-primary)] break-all">
                      {l.url}
                    </p>

                    {!l.ok && l.error && (
                      <p className="text-[11px] text-rose-500 font-medium">Error: {l.error}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost p-2"
                      title="Open URL"
                    >
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      href={
                        l.sourceType === "project"
                          ? "/admin/projects"
                          : `/admin/posts/${l.sourceId}/edit`
                      }
                      className="btn-ghost px-3 py-2 text-xs"
                    >
                      Edit Source
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Projects Health */}
      {activeTab === "projects" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {initialProjects.map((prj) => {
            const hasLive = Boolean(prj.live_url && prj.live_url.trim());
            const hasGithub = Boolean(prj.github_url && prj.github_url.trim());
            const hasImage = Boolean(prj.image_url && prj.image_url.trim());

            return (
              <div
                key={prj.id}
                className="rounded-2xl border border-[var(--border)] p-5 shadow-card space-y-3"
                style={{ background: "var(--bg-surface)" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-bold text-[var(--text-primary)] truncate">
                      {prj.title}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-1">
                      {prj.description}
                    </p>
                  </div>
                  <Link
                    href="/admin/projects"
                    className="btn-ghost p-2 flex-shrink-0"
                    title="Edit in Projects Manager"
                  >
                    <FiEdit2 className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border)] font-mono text-[11px]">
                  {[
                    { ok: hasLive, label: "Live Demo", warn: false },
                    { ok: hasGithub, label: "GitHub", warn: true },
                    { ok: hasImage, label: "Thumbnail", warn: false },
                  ].map((chk) => (
                    <div
                      key={chk.label}
                      className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl border ${
                        chk.ok
                          ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-500"
                          : chk.warn
                            ? "bg-amber-500/10 border-amber-500/25 text-amber-500"
                            : "bg-rose-500/10 border-rose-500/25 text-rose-500"
                      }`}
                    >
                      {chk.ok ? (
                        <FiCheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      ) : chk.warn ? (
                        <FiAlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                      ) : (
                        <FiXCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      )}
                      <span className="truncate">{chk.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
