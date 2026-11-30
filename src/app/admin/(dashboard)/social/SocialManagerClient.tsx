"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { FaLinkedin, FaMedium, FaTwitter } from "react-icons/fa";
import {
  FiExternalLink,
  FiCopy,
  FiCheck,
  FiCpu,
  FiSend,
  FiClock,
  FiTrash2,
} from "react-icons/fi";

interface Post {
  id: string;
  title_en: string;
  slug: string;
  excerpt_en?: string | null;
  content_en?: string | null;
  cover_image_url?: string | null;
  status: string;
  cat_name?: string | null;
}

interface SocialContent {
  linkedin: {
    post: string;
    hashtags: string[];
    hook?: string;
  };
  devto: {
    title: string;
    article: string;
    tags: string[];
  };
  medium: {
    title: string;
    subtitle: string;
    story: string;
    tags: string[];
  };
  twitter: {
    tweet: string;
    thread: string[];
  };
}

interface CrossPostLog {
  id: string;
  postTitle: string;
  platform: "devto" | "medium" | "linkedin" | "twitter";
  status: string;
  url?: string;
  timestamp: string;
}

export default function SocialManagerClient({ initialPosts }: { initialPosts: Post[] }) {
  const [selectedPostId, setSelectedPostId] = useState<string>(initialPosts[0]?.id || "");
  const [activePlatform, setActivePlatform] = useState<
    "linkedin" | "devto" | "medium" | "twitter"
  >("linkedin");
  const [generating, setGenerating] = useState(false);
  const [crossPosting, setCrossPosting] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [history, setHistory] = useState<CrossPostLog[]>([]);

  const selectedPost = initialPosts.find((p) => p.id === selectedPostId) || initialPosts[0];

  const [social, setSocial] = useState<SocialContent>({
    linkedin: {
      post: "",
      hashtags: ["#WebDev", "#React", "#SoftwareEngineering", "#FullStack"],
    },
    devto: {
      title: "",
      article: "",
      tags: ["webdev", "javascript", "programming", "react"],
    },
    medium: {
      title: "",
      subtitle: "",
      story: "",
      tags: ["Software Development", "Technology", "Web Development"],
    },
    twitter: {
      tweet: "",
      thread: [],
    },
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("admin_social_history");
      if (saved) setHistory(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const saveHistoryLog = (log: Omit<CrossPostLog, "id" | "timestamp">) => {
    const newLog: CrossPostLog = {
      ...log,
      id: String(Date.now()),
      timestamp: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    const updated = [newLog, ...history].slice(0, 30);
    setHistory(updated);
    try {
      localStorage.setItem("admin_social_history", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!selectedPost) return;

    const canonicalUrl = `https://zahidhasantonmoy.vercel.app/blog/${selectedPost.slug}`;
    const defaultBody = `Just published a new article: "${selectedPost.title_en}"!\n\n${
      selectedPost.excerpt_en || "Here is an in-depth dive into engineering and best practices."
    }\n\nRead the full article here:\n${canonicalUrl}?utm_source=linkedin&utm_medium=social`;

    setSocial((prev) => ({
      linkedin: {
        post: prev.linkedin.post || defaultBody,
        hashtags: prev.linkedin.hashtags.length
          ? prev.linkedin.hashtags
          : ["#WebDev", "#React", "#FullStack"],
      },
      devto: {
        title: prev.devto.title || selectedPost.title_en,
        article: prev.devto.article || selectedPost.content_en || "",
        tags: prev.devto.tags.length
          ? prev.devto.tags
          : ["webdev", "javascript", "tech", "programming"],
      },
      medium: {
        title: prev.medium.title || selectedPost.title_en,
        subtitle: prev.medium.subtitle || selectedPost.excerpt_en || "",
        story: prev.medium.story || selectedPost.content_en || "",
        tags: prev.medium.tags.length
          ? prev.medium.tags
          : ["Software Development", "Web Development"],
      },
      twitter: {
        tweet:
          prev.twitter.tweet ||
          `Check out my latest article: "${selectedPost.title_en}"\n\n${canonicalUrl}?utm_source=twitter #webdev #react`,
        thread: prev.twitter.thread,
      },
    }));
  }, [selectedPostId, selectedPost]);

  const handleGenerateAll = async () => {
    if (!selectedPost) {
      toast.error("Please select a post first.");
      return;
    }

    setGenerating(true);
    const toastId = toast.loading(
      "Generating tailored copy for LinkedIn, DEV.to, Medium & X..."
    );

    try {
      const res = await fetch("/api/admin/generate-social", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: selectedPost.title_en,
          content: selectedPost.content_en,
          slug: selectedPost.slug,
          tags: selectedPost.cat_name ? [selectedPost.cat_name] : ["Web Development"],
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate social content");

      setSocial(data.social);
      toast.success("Social content generated for all platforms!", { id: toastId });
    } catch (err: any) {
      toast.error(err.message || "Generation failed", { id: toastId });
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`Copied ${label} to clipboard!`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handlePublishDevTo = async () => {
    if (!selectedPost) return;
    setCrossPosting((p) => ({ ...p, devto: true }));
    const toastId = toast.loading("Publishing draft to DEV.to...");

    try {
      const res = await fetch("/api/admin/cross-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: "devto",
          title: social.devto.title || selectedPost.title_en,
          content: social.devto.article || selectedPost.content_en,
          tags: social.devto.tags,
          canonicalUrl: `https://zahidhasantonmoy.vercel.app/blog/${selectedPost.slug}`,
          coverImage: selectedPost.cover_image_url,
          description: selectedPost.excerpt_en,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "DEV.to cross-post failed");

      saveHistoryLog({
        postTitle: selectedPost.title_en,
        platform: "devto",
        status: data.status === "draft" ? "Draft created" : "Published",
        url: data.url,
      });

      toast.success("DEV.to draft created successfully!", { id: toastId });
      if (data.url) window.open(data.url, "_blank");
    } catch (err: any) {
      toast.error(err.message || "Failed to post to DEV.to", { id: toastId });
    } finally {
      setCrossPosting((p) => ({ ...p, devto: false }));
    }
  };

  const handlePublishMedium = async () => {
    if (!selectedPost) return;
    setCrossPosting((p) => ({ ...p, medium: true }));
    const toastId = toast.loading("Publishing story to Medium...");

    try {
      const res = await fetch("/api/admin/cross-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: "medium",
          title: social.medium.title || selectedPost.title_en,
          content: social.medium.story || selectedPost.content_en,
          tags: social.medium.tags,
          canonicalUrl: `https://zahidhasantonmoy.vercel.app/blog/${selectedPost.slug}`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.needsToken) {
          copyToClipboard(
            `# ${social.medium.title}\n\n${social.medium.story}\n\n---\n*Originally published at https://zahidhasantonmoy.vercel.app/blog/${selectedPost.slug}*`,
            "medium_quick",
            "Medium Markdown"
          );
          window.open("https://medium.com/new-story", "_blank");
          toast(
            "MEDIUM_INTEGRATION_TOKEN is not configured. Formatted story copied and Medium editor opened.",
            { id: toastId, duration: 6000 }
          );
          return;
        }
        throw new Error(data.error || "Medium cross-post failed");
      }

      saveHistoryLog({
        postTitle: selectedPost.title_en,
        platform: "medium",
        status: "Draft created",
        url: data.url,
      });

      toast.success("Medium draft story created successfully!", { id: toastId });
      if (data.url) window.open(data.url, "_blank");
    } catch (err: any) {
      toast.error(err.message || "Failed to publish to Medium", { id: toastId });
    } finally {
      setCrossPosting((p) => ({ ...p, medium: false }));
    }
  };

  const handleShareLinkedIn = () => {
    if (!selectedPost) return;
    const url = `https://zahidhasantonmoy.vercel.app/blog/${selectedPost.slug}?utm_source=linkedin&utm_medium=social`;
    const fullText = `${social.linkedin.post}\n\n${social.linkedin.hashtags.join(" ")}`;
    copyToClipboard(fullText, "linkedin_share", "LinkedIn text");
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      "_blank"
    );
  };

  const handleShareTwitter = () => {
    const text = social.twitter.tweet;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const canonicalUrl = selectedPost
    ? `https://zahidhasantonmoy.vercel.app/blog/${selectedPost.slug}`
    : "https://zahidhasantonmoy.vercel.app/blog";

  const linkedinCharCount =
    social.linkedin.post.length + social.linkedin.hashtags.join(" ").length + 2;

  return (
    <div className="max-w-7xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Publishing / Syndication</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Social &amp; Cross-Post Hub
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Generate AI copy and syndicate articles to LinkedIn, DEV.to, Medium, and X with canonical links.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateAll}
          disabled={generating || !selectedPost}
          className="btn-primary px-5 py-2.5 text-xs self-start lg:self-auto disabled:opacity-50"
        >
          <FiCpu className="w-4 h-4" aria-hidden="true" />
          <span>{generating ? "Generating AI Copy..." : "Generate All Platforms"}</span>
        </button>
      </div>

      {/* Article Selector Bar */}
      <div
        className="rounded-2xl border border-[var(--border)] p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-card"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <label
            htmlFor="post-select"
            className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] whitespace-nowrap"
          >
            Source Article
          </label>
          <select
            id="post-select"
            value={selectedPostId}
            onChange={(e) => setSelectedPostId(e.target.value)}
            className="input-field py-2 text-xs sm:text-sm flex-1"
          >
            {initialPosts.map((post) => (
              <option key={post.id} value={post.id}>
                {post.title_en} ({post.status})
              </option>
            ))}
          </select>
        </div>

        {selectedPost && (
          <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--text-muted)] justify-end">
            <span className="truncate max-w-[220px] text-[var(--text-secondary)]">
              /blog/{selectedPost.slug}
            </span>
            <a
              href={canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Live Article"
              className="btn-ghost p-2"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols — Platform Tabs & Editor */}
        <div className="lg:col-span-7 space-y-5">
          {/* Platform Switcher */}
          <div
            className="flex items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--border)] overflow-x-auto"
            style={{ background: "var(--bg-surface)" }}
          >
            {(
              [
                { key: "linkedin", label: "LinkedIn", icon: FaLinkedin },
                { key: "devto", label: "DEV.to", icon: null },
                { key: "medium", label: "Medium", icon: FaMedium },
                { key: "twitter", label: "X / Twitter", icon: FaTwitter },
              ] as const
            ).map(({ key, label, icon: Icon }) => {
              const active = activePlatform === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePlatform(key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-base)]"
                  }`}
                >
                  {Icon ? (
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <span className="font-mono text-[10px] font-bold border border-current px-1 rounded">
                      DEV
                    </span>
                  )}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* LinkedIn Editor */}
          {activePlatform === "linkedin" && (
            <div
              className="rounded-2xl border border-[var(--border)] p-6 shadow-card space-y-4"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] flex items-center gap-2">
                  <FaLinkedin className="w-4 h-4" /> LinkedIn Post Editor
                </span>
                <span
                  className={`font-mono text-xs font-semibold ${
                    linkedinCharCount > 3000 ? "text-rose-500" : "text-[var(--text-muted)]"
                  }`}
                >
                  {linkedinCharCount.toLocaleString()} / 3,000 chars
                </span>
              </div>

              <textarea
                rows={11}
                value={social.linkedin.post}
                onChange={(e) =>
                  setSocial((prev) => ({
                    ...prev,
                    linkedin: { ...prev.linkedin, post: e.target.value },
                  }))
                }
                placeholder="Write or generate your LinkedIn post..."
                className="input-field text-sm leading-relaxed resize-y"
              />

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Hashtags (space separated)
                </label>
                <input
                  type="text"
                  value={social.linkedin.hashtags.join(" ")}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      linkedin: {
                        ...prev.linkedin,
                        hashtags: e.target.value.split(/\s+/).filter(Boolean),
                      },
                    }))
                  }
                  className="input-field font-mono text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleShareLinkedIn}
                  className="btn-primary px-5 py-2.5 text-xs"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  <span>Copy &amp; Share to LinkedIn</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      `${social.linkedin.post}\n\n${social.linkedin.hashtags.join(" ")}`,
                      "linkedin_copy",
                      "LinkedIn Post"
                    )
                  }
                  className="btn-ghost px-4 py-2.5 text-xs"
                >
                  {copiedKey === "linkedin_copy" ? (
                    <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                  <span>Copy Formatted Post</span>
                </button>
              </div>
            </div>
          )}

          {/* DEV.to Editor */}
          {activePlatform === "devto" && (
            <div
              className="rounded-2xl border border-[var(--border)] p-6 shadow-card space-y-4"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                  DEV.to Article Draft
                </span>
                <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                  Canonical URL Protected
                </span>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  value={social.devto.title}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      devto: { ...prev.devto, title: e.target.value },
                    }))
                  }
                  className="input-field text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Tags (max 4, lowercase)
                </label>
                <input
                  type="text"
                  value={social.devto.tags.join(", ")}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      devto: {
                        ...prev.devto,
                        tags: e.target.value.split(",").map((t) => t.trim().toLowerCase()),
                      },
                    }))
                  }
                  className="input-field font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Markdown Body
                </label>
                <textarea
                  rows={10}
                  value={social.devto.article}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      devto: { ...prev.devto, article: e.target.value },
                    }))
                  }
                  className="input-field font-mono text-xs resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handlePublishDevTo}
                  disabled={crossPosting.devto}
                  className="btn-primary px-5 py-2.5 text-xs disabled:opacity-50"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  <span>
                    {crossPosting.devto ? "Publishing..." : "Publish to DEV.to (Draft)"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      `# ${social.devto.title}\n\n${social.devto.article}`,
                      "devto_copy",
                      "DEV.to Markdown"
                    )
                  }
                  className="btn-ghost px-4 py-2.5 text-xs"
                >
                  {copiedKey === "devto_copy" ? (
                    <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                  <span>Copy Markdown</span>
                </button>
              </div>
            </div>
          )}

          {/* Medium Editor */}
          {activePlatform === "medium" && (
            <div
              className="rounded-2xl border border-[var(--border)] p-6 shadow-card space-y-4"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                  <FaMedium className="w-4 h-4 text-[var(--accent-primary)]" /> Medium Story
                </span>
                <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                  Canonical SEO Protected
                </span>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Story Title
                </label>
                <input
                  type="text"
                  value={social.medium.title}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      medium: { ...prev.medium, title: e.target.value },
                    }))
                  }
                  className="input-field text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={social.medium.subtitle}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      medium: { ...prev.medium, subtitle: e.target.value },
                    }))
                  }
                  className="input-field text-xs"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Tags (up to 5)
                </label>
                <input
                  type="text"
                  value={social.medium.tags.join(", ")}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      medium: {
                        ...prev.medium,
                        tags: e.target.value.split(",").map((t) => t.trim()),
                      },
                    }))
                  }
                  className="input-field font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Story Content
                </label>
                <textarea
                  rows={8}
                  value={social.medium.story}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      medium: { ...prev.medium, story: e.target.value },
                    }))
                  }
                  className="input-field font-mono text-xs resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handlePublishMedium}
                  disabled={crossPosting.medium}
                  className="btn-primary px-5 py-2.5 text-xs disabled:opacity-50"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  <span>{crossPosting.medium ? "Publishing..." : "Publish to Medium"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      `# ${social.medium.title}\n\n${social.medium.story}\n\n---\n*Originally published at ${canonicalUrl}*`,
                      "medium_copy",
                      "Medium Story"
                    )
                  }
                  className="btn-ghost px-4 py-2.5 text-xs"
                >
                  {copiedKey === "medium_copy" ? (
                    <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                  <span>Copy Markdown</span>
                </button>
                <a
                  href="https://medium.com/new-story"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost px-3.5 py-2.5 text-xs"
                >
                  <span>Medium Editor</span>
                  <FiExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* Twitter / X Editor */}
          {activePlatform === "twitter" && (
            <div
              className="rounded-2xl border border-[var(--border)] p-6 shadow-card space-y-4"
              style={{ background: "var(--bg-surface)" }}
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                  <FaTwitter className="w-4 h-4 text-[var(--accent-primary)]" /> X / Twitter Composer
                </span>
                <span
                  className={`font-mono text-xs font-semibold ${
                    social.twitter.tweet.length > 280 ? "text-rose-500" : "text-[var(--text-muted)]"
                  }`}
                >
                  {social.twitter.tweet.length} / 280 chars
                </span>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Main Post
                </label>
                <textarea
                  rows={5}
                  value={social.twitter.tweet}
                  onChange={(e) =>
                    setSocial((prev) => ({
                      ...prev,
                      twitter: { ...prev.twitter, tweet: e.target.value },
                    }))
                  }
                  className="input-field text-sm resize-y"
                />
              </div>

              {social.twitter.thread && social.twitter.thread.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Thread Breakdown
                  </span>
                  {social.twitter.thread.map((t, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-[var(--border)] text-xs text-[var(--text-primary)]"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <span className="font-mono font-bold text-[var(--accent-primary)] block mb-1">
                        Part {idx + 1}
                      </span>
                      {t}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleShareTwitter}
                  className="btn-primary px-5 py-2.5 text-xs"
                >
                  <FaTwitter className="w-3.5 h-3.5" />
                  <span>Post on X</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(social.twitter.tweet, "twitter_copy", "Tweet text")
                  }
                  className="btn-ghost px-4 py-2.5 text-xs"
                >
                  {copiedKey === "twitter_copy" ? (
                    <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  ) : (
                    <FiCopy className="w-3.5 h-3.5" />
                  )}
                  <span>Copy Post</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right 5 Cols — Live Preview Card & Syndication Log */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live LinkedIn Feed Preview */}
          <div
            className="rounded-2xl border border-[var(--border-strong)] overflow-hidden shadow-card"
            style={{ background: "var(--bg-surface)" }}
          >
            <div className="p-4 border-b border-[var(--border)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
                  <img
                    src="/images/portrait-cafe.jpg"
                    alt="Zahid Hasan Tonmoy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-[var(--text-primary)] truncate">
                    Zahid Hasan Tonmoy
                  </h4>
                  <p className="font-mono text-[10px] text-[var(--text-secondary)] truncate">
                    MERN &amp; AI Agent Developer · Just now
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold flex-shrink-0">
                Feed Preview
              </span>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs whitespace-pre-wrap leading-relaxed text-[var(--text-primary)] max-h-56 overflow-y-auto">
                {social.linkedin.post || "Your LinkedIn post preview will appear here..."}
              </p>

              {social.linkedin.hashtags.length > 0 && (
                <p className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                  {social.linkedin.hashtags.join(" ")}
                </p>
              )}
            </div>

            {selectedPost && (
              <div
                className="border-t border-[var(--border)] p-3.5"
                style={{ background: "var(--bg-base)" }}
              >
                {selectedPost.cover_image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedPost.cover_image_url}
                    alt={selectedPost.title_en}
                    className="w-full h-32 object-cover rounded-xl mb-2.5 border border-[var(--border)]"
                  />
                ) : (
                  <div
                    className="w-full h-24 rounded-xl mb-2.5 flex items-center justify-center px-4 text-center font-display text-xs font-bold border border-[var(--border)] text-[var(--text-primary)]"
                    style={{ background: "var(--bg-surface-elevated)" }}
                  >
                    {selectedPost.title_en}
                  </div>
                )}
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  zahidhasantonmoy.vercel.app
                </p>
                <p className="font-display text-xs font-bold text-[var(--text-primary)] line-clamp-1 mt-0.5">
                  {selectedPost.title_en}
                </p>
              </div>
            )}
          </div>

          {/* Syndication History */}
          <div
            className="rounded-2xl border border-[var(--border)] p-5 shadow-card space-y-4"
            style={{ background: "var(--bg-surface)" }}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <FiClock className="w-3.5 h-3.5" />
                <span>Cross-Post History</span>
              </h3>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setHistory([]);
                    localStorage.removeItem("admin_social_history");
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] hover:text-rose-500 transition-colors"
                >
                  <FiTrash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] py-2">
                No recent syndication activity recorded yet. Publishing to DEV.to or Medium will be logged here.
              </p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {history.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl border border-[var(--border)] flex items-center justify-between gap-2 text-xs"
                    style={{ background: "var(--bg-base)" }}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded uppercase bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                          {log.platform}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--text-muted)]">
                          {log.timestamp}
                        </span>
                      </div>
                      <p className="text-[var(--text-primary)] truncate font-medium">
                        {log.postTitle}
                      </p>
                    </div>

                    {log.url && (
                      <a
                        href={log.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost p-1.5 flex-shrink-0"
                      >
                        <FiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
