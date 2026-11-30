"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { CldUploadWidget } from "next-cloudinary";
import toast from "react-hot-toast";
import {
  FiSearch,
  FiCopy,
  FiCheck,
  FiExternalLink,
  FiUploadCloud,
  FiImage,
  FiX,
  FiLink,
} from "react-icons/fi";

export interface MediaItem {
  id: string;
  url: string;
  title: string;
  source: "blog" | "journal" | "project" | "upload";
  sourceId?: string;
  createdAt: string;
}

export default function MediaLibraryClient({
  initialMedia,
}: {
  initialMedia: MediaItem[];
}) {
  const [mediaList, setMediaList] = useState<MediaItem[]>(initialMedia);
  const [filter, setFilter] = useState<"all" | "blog" | "journal" | "project" | "upload">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<"url" | "markdown" | null>(null);
  const [activeModalItem, setActiveModalItem] = useState<MediaItem | null>(null);

  const [showAddUrlModal, setShowAddUrlModal] = useState(false);
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("admin_custom_media");
      if (stored) {
        const parsed: MediaItem[] = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMediaList((prev) => {
            const existingIds = new Set(prev.map((m) => m.id));
            const newOnes = parsed.filter((m) => !existingIds.has(m.id));
            return [...newOnes, ...prev];
          });
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const saveCustomMedia = (newItem: MediaItem) => {
    try {
      const stored = localStorage.getItem("admin_custom_media");
      const parsed: MediaItem[] = stored ? JSON.parse(stored) : [];
      const updated = [newItem, ...parsed.filter((m) => m.url !== newItem.url)];
      localStorage.setItem("admin_custom_media", JSON.stringify(updated.slice(0, 50)));
    } catch {
      // ignore
    }
  };

  const handleUploadSuccess = (result: any) => {
    if (result.info && result.info.secure_url) {
      const uploadedItem: MediaItem = {
        id: `upload-${Date.now()}`,
        url: result.info.secure_url,
        title: result.info.original_filename || "Uploaded Asset",
        source: "upload",
        createdAt: new Date().toISOString(),
      };
      setMediaList((prev) => [uploadedItem, ...prev]);
      saveCustomMedia(uploadedItem);
      toast.success("Image uploaded and added to Media Library!");
    }
  };

  const handleAddManualUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;
    const manualItem: MediaItem = {
      id: `manual-${Date.now()}`,
      url: newUrl.trim(),
      title: newTitle.trim() || "Web Image Asset",
      source: "upload",
      createdAt: new Date().toISOString(),
    };
    setMediaList((prev) => [manualItem, ...prev]);
    saveCustomMedia(manualItem);
    setNewUrl("");
    setNewTitle("");
    setShowAddUrlModal(false);
    toast.success("External asset URL added to Media Library!");
  };

  const copyToClipboard = async (text: string, id: string, type: "url" | "markdown") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setCopiedType(type);
      toast.success(type === "url" ? "Image URL copied!" : "Markdown image tag copied!");
      setTimeout(() => {
        setCopiedId(null);
        setCopiedType(null);
      }, 2000);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const filteredMedia = useMemo(() => {
    return mediaList.filter((item) => {
      if (filter !== "all" && item.source !== filter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return item.title.toLowerCase().includes(q) || item.url.toLowerCase().includes(q);
      }
      return true;
    });
  }, [mediaList, filter, searchQuery]);

  const stats = useMemo(
    () => ({
      total: mediaList.length,
      blog: mediaList.filter((m) => m.source === "blog").length,
      journal: mediaList.filter((m) => m.source === "journal").length,
      project: mediaList.filter((m) => m.source === "project").length,
      upload: mediaList.filter((m) => m.source === "upload").length,
    }),
    [mediaList]
  );

  const metricFilters: { key: typeof filter; label: string; count: number }[] = [
    { key: "all", label: "All Media", count: stats.total },
    { key: "blog", label: "Blog Covers", count: stats.blog },
    { key: "journal", label: "Dev Journals", count: stats.journal },
    { key: "project", label: "Projects", count: stats.project },
    { key: "upload", label: "Direct Uploads", count: stats.upload },
  ];

  return (
    <div className="max-w-7xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <span className="section-eyebrow mb-2">Publishing / Assets</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Media Library
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Browse, upload via Cloudinary, and copy direct CDN URLs or Markdown tags ({stats.total}{" "}
            assets).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddUrlModal(true)}
            className="btn-ghost px-3.5 py-2 text-xs"
          >
            <FiLink className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Add External URL</span>
          </button>

          <CldUploadWidget
            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "portfolio_preset"}
            onSuccess={handleUploadSuccess}
          >
            {({ open }) => (
              <button
                type="button"
                onClick={() => open()}
                className="btn-primary px-4 py-2 text-xs"
              >
                <FiUploadCloud className="w-4 h-4" aria-hidden="true" />
                <span>Upload Media</span>
              </button>
            )}
          </CldUploadWidget>
        </div>
      </div>

      {/* Filter & KPI Metric Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {metricFilters.map((m) => {
          const active = filter === m.key;
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => setFilter(m.key)}
              style={{
                background: active ? "var(--accent-soft)" : "var(--bg-surface)",
              }}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                active
                  ? "border-[var(--accent-primary)]/50 shadow-sm"
                  : "border-[var(--border)] hover:border-[var(--border-strong)]"
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {m.label}
              </p>
              <p
                className="font-display text-2xl font-bold mt-1"
                style={{ color: active ? "var(--accent-primary)" : "var(--text-primary)" }}
              >
                {m.count}
              </p>
            </button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl border border-[var(--border)]"
        style={{ background: "var(--bg-surface)" }}
      >
        <div className="relative flex-1 max-w-md">
          <FiSearch
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] w-4 h-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assets by title or URL..."
            className="input-field pl-10 pr-8 py-2 text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <span className="font-mono text-xs text-[var(--text-muted)] px-2">
          Showing {filteredMedia.length} of {mediaList.length}
        </span>
      </div>

      {/* Gallery Grid */}
      {filteredMedia.length === 0 ? (
        <div
          className="text-center py-20 rounded-2xl border border-dashed border-[var(--border-strong)]"
          style={{ background: "var(--bg-surface)" }}
        >
          <FiImage className="w-8 h-8 text-[var(--text-muted)] mx-auto mb-3" />
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            No media assets found
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-sm mx-auto">
            {searchQuery
              ? `No images match "${searchQuery}". Try another keyword.`
              : "Upload via Cloudinary or add an external URL to populate your library."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredMedia.map((item) => {
            const isCopiedUrl = copiedId === item.id && copiedType === "url";
            const isCopiedMarkdown = copiedId === item.id && copiedType === "markdown";

            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-[var(--border)] hover:border-[var(--accent-primary)]/50 overflow-hidden shadow-card transition-all flex flex-col"
                style={{ background: "var(--bg-surface)" }}
              >
                <div
                  className="relative aspect-[16/10] overflow-hidden cursor-pointer border-b border-[var(--border)]"
                  style={{ background: "var(--bg-surface-elevated)" }}
                  onClick={() => setActiveModalItem(item)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-sm text-white font-mono text-[10px] inline-flex items-center gap-1.5">
                      <FiExternalLink className="w-3 h-3" /> Preview
                    </span>
                  </div>
                  <span
                    className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase tracking-wider text-white border border-white/15 backdrop-blur-md"
                    style={{ background: "rgba(9, 10, 13, 0.78)" }}
                  >
                    {item.source}
                  </span>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h4
                      className="font-display text-xs font-bold text-[var(--text-primary)] line-clamp-1"
                      title={item.title}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="font-mono text-[10px] text-[var(--text-muted)] truncate mt-0.5"
                      title={item.url}
                    >
                      {item.url}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 pt-2.5 border-t border-[var(--border)]">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.url, item.id, "url")}
                      className={`flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg font-mono text-[10px] font-semibold border transition-colors ${
                        isCopiedUrl
                          ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent"
                          : "bg-[var(--bg-base)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {isCopiedUrl ? <FiCheck className="w-3 h-3" /> : <FiCopy className="w-3 h-3" />}
                      <span>{isCopiedUrl ? "Copied" : "Copy URL"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(
                          `![${item.title.replace(/[\[\]]/g, "")}](${item.url})`,
                          item.id,
                          "markdown"
                        )
                      }
                      className={`flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg font-mono text-[10px] font-semibold border transition-colors ${
                        isCopiedMarkdown
                          ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent"
                          : "bg-[var(--accent-soft)] border-[var(--accent-primary)]/25 text-[var(--accent-primary)] hover:brightness-110"
                      }`}
                    >
                      {isCopiedMarkdown ? (
                        <FiCheck className="w-3 h-3" />
                      ) : (
                        <FiImage className="w-3 h-3" />
                      )}
                      <span>{isCopiedMarkdown ? "Copied" : "Copy MD"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="rounded-3xl border border-[var(--border-strong)] max-w-3xl w-full overflow-hidden shadow-2xl space-y-4 p-5 sm:p-6"
            style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {activeModalItem.title}
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-muted)] uppercase">
                  Source: {activeModalItem.source}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center"
                style={{ background: "var(--bg-base)" }}
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden flex items-center justify-center max-h-[55vh] bg-black/90 border border-[var(--border)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeModalItem.url}
                alt={activeModalItem.title}
                className="max-h-[55vh] max-w-full object-contain"
              />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                Image CDN Link
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={activeModalItem.url}
                  className="input-field font-mono text-xs flex-1 select-all"
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(activeModalItem.url, activeModalItem.id, "url")}
                  className="btn-primary px-3.5 py-2.5 text-xs flex-shrink-0"
                >
                  <FiCopy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
                <a
                  href={activeModalItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open full size"
                  className="btn-ghost p-2.5 flex-shrink-0"
                >
                  <FiExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {activeModalItem.sourceId && (
              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--text-muted)]">Attached Resource:</span>
                <Link
                  href={
                    activeModalItem.source === "project"
                      ? "/admin/projects"
                      : `/admin/posts/${activeModalItem.sourceId}/edit`
                  }
                  className="text-[var(--accent-primary)] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>
                    Edit in {activeModalItem.source === "project" ? "Projects" : "Post Editor"}
                  </span>
                  <FiExternalLink className="w-3 h-3" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Manual URL Modal */}
      {showAddUrlModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAddUrlModal(false)}
        >
          <form
            onSubmit={handleAddManualUrl}
            className="rounded-3xl border border-[var(--border-strong)] max-w-md w-full p-6 space-y-4 shadow-2xl"
            style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                <FiLink className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>Add External Image URL</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAddUrlModal(false)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://res.cloudinary.com/..."
                  className="input-field font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Title / Caption
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Next.js Architecture Diagram"
                  className="input-field text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddUrlModal(false)}
                className="btn-ghost px-4 py-2 text-xs"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary px-4 py-2 text-xs">
                Add to Library
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
