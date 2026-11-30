"use client";

import React, { useState } from "react";
import { FiX, FiMonitor, FiSmartphone, FiSearch, FiCpu } from "react-icons/fi";

interface SerpPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  slug: string;
  coverImage?: string | null;
  publishDate?: string | null;
}

export default function SerpPreviewModal({
  isOpen,
  onClose,
  title,
  seoTitle,
  metaDescription,
  slug,
  coverImage,
  publishDate,
}: SerpPreviewModalProps) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [activeTab, setActiveTab] = useState<"google" | "social">("google");

  if (!isOpen) return null;

  const displayTitle = (seoTitle || title || "Your Article Title").trim();
  const displayDesc = (
    metaDescription ||
    "Read this in-depth guide covering modern web development, software engineering best practices, and hands-on developer insights."
  ).trim();
  const url = `https://zahidhasantonmoy.vercel.app/blog/${slug || "your-article-slug"}`;
  const dateFormatted = publishDate
    ? new Date(publishDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Nov 30, 2026";

  const titleLength = displayTitle.length;
  const descLength = displayDesc.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl border border-[var(--border-strong)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="px-6 py-4 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3"
          style={{ background: "var(--bg-base)" }}
        >
          <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
            <FiSearch className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Live SERP &amp; Social Simulator</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="flex items-center gap-1 p-1 rounded-xl border border-[var(--border)] font-mono text-xs"
              style={{ background: "var(--bg-surface)" }}
            >
              <button
                type="button"
                onClick={() => setActiveTab("google")}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  activeTab === "google"
                    ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Google Search
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("social")}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  activeTab === "social"
                    ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Social Card
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close simulator"
              className="w-8 h-8 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center"
              style={{ background: "var(--bg-surface)" }}
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {activeTab === "google" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Search Snippet Preview
                </span>
                <div
                  className="flex items-center gap-1 p-1 rounded-xl border border-[var(--border)] font-mono text-xs"
                  style={{ background: "var(--bg-base)" }}
                >
                  <button
                    type="button"
                    onClick={() => setDevice("desktop")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                      device === "desktop"
                        ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    <FiMonitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDevice("mobile")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                      device === "mobile"
                        ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    <FiSmartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              {/* Authentic Google SERP Light Card */}
              <div
                className={`p-5 rounded-2xl bg-white text-[#202124] shadow-sm font-sans border border-[var(--border)] transition-all ${
                  device === "mobile" ? "max-w-[380px] mx-auto" : "w-full"
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs">
                  <div className="w-5 h-5 rounded-full bg-[#059669] flex items-center justify-center text-white text-[10px] font-bold">
                    Z
                  </div>
                  <div className="leading-none min-w-0">
                    <p className="text-[12px] text-[#202124] font-medium truncate">
                      Zahid Hasan Tonmoy
                    </p>
                    <p className="text-[10px] text-[#4d5156] truncate">{url}</p>
                  </div>
                </div>

                <h3 className="text-lg md:text-xl font-normal text-[#1a0dab] hover:underline cursor-pointer leading-snug line-clamp-2">
                  {displayTitle}
                </h3>

                <p className="text-xs md:text-sm text-[#4d5156] mt-1.5 leading-relaxed line-clamp-3">
                  <span className="text-[#70757a] font-medium">{dateFormatted} — </span>
                  {displayDesc}
                </p>
              </div>

              {/* Character Metrics */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div
                  className="p-3.5 rounded-xl border border-[var(--border)]"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-secondary)]">Title Length</span>
                    <span
                      className={`font-mono font-bold ${
                        titleLength > 60 ? "text-amber-500" : "text-emerald-500"
                      }`}
                    >
                      {titleLength} / 60
                    </span>
                  </div>
                  <div
                    className="w-full h-1.5 rounded-full mt-2 overflow-hidden"
                    style={{ background: "var(--bg-surface-elevated)" }}
                  >
                    <div
                      className={`h-full ${titleLength > 60 ? "bg-amber-500" : "bg-emerald-500"}`}
                      style={{ width: `${Math.min(100, (titleLength / 60) * 100)}%` }}
                    />
                  </div>
                </div>

                <div
                  className="p-3.5 rounded-xl border border-[var(--border)]"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-secondary)]">Meta Desc</span>
                    <span
                      className={`font-mono font-bold ${
                        descLength > 160 ? "text-amber-500" : "text-emerald-500"
                      }`}
                    >
                      {descLength} / 160
                    </span>
                  </div>
                  <div
                    className="w-full h-1.5 rounded-full mt-2 overflow-hidden"
                    style={{ background: "var(--bg-surface-elevated)" }}
                  >
                    <div
                      className={`h-full ${descLength > 160 ? "bg-amber-500" : "bg-emerald-500"}`}
                      style={{ width: `${Math.min(100, (descLength / 160) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* AI Overview Citation Simulation */}
              <div
                className="p-4 rounded-2xl border border-[var(--accent-primary)]/30 space-y-2"
                style={{ background: "var(--accent-soft)" }}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent-primary)]">
                  <FiCpu className="w-4 h-4" />
                  <span>AI Overview Citation Simulation</span>
                </div>
                <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                  &ldquo;According to software engineer <strong>Zahid Hasan Tonmoy</strong>,{" "}
                  {displayDesc.slice(0, 120)}...&rdquo;
                </p>
                <span
                  className="inline-flex items-center px-2.5 py-0.5 rounded-md font-mono text-[10px] border border-[var(--border)] text-[var(--text-secondary)]"
                  style={{ background: "var(--bg-base)" }}
                >
                  Source: zahidhasantonmoy.vercel.app
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
                OpenGraph &amp; Social Card (1200 &times; 630)
              </span>

              <div
                className="rounded-2xl border border-[var(--border-strong)] overflow-hidden shadow-card max-w-lg mx-auto"
                style={{ background: "var(--bg-base)" }}
              >
                {coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverImage}
                    alt={displayTitle}
                    className="w-full h-56 object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-48 flex items-center justify-center p-6 text-center border-b border-[var(--border)]"
                    style={{ background: "var(--bg-surface-elevated)" }}
                  >
                    <span className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                      {displayTitle}
                    </span>
                  </div>
                )}

                <div className="p-4 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    zahidhasantonmoy.vercel.app
                  </p>
                  <h4 className="font-display text-sm font-bold text-[var(--text-primary)] line-clamp-1">
                    {displayTitle}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                    {displayDesc}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-3.5 border-t border-[var(--border)] flex justify-end"
          style={{ background: "var(--bg-base)" }}
        >
          <button type="button" onClick={onClose} className="btn-primary px-5 py-2 text-xs">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
