"use client";

import React from "react";
import Link from "next/link";
import type { Post } from "@/types/blog";
import { FiBookOpen, FiClock } from "react-icons/fi";

interface SidebarRelatedPostsProps {
  posts: Post[];
  lang?: "en" | "bn";
}

export default function SidebarRelatedPosts({
  posts,
  lang = "en",
}: SidebarRelatedPostsProps) {
  if (!posts || posts.length === 0) return null;

  const isBn = lang === "bn";
  const displayPosts = posts.slice(0, 3);

  return (
    <div
      className="p-5 rounded-2xl border border-[var(--border)] shadow-card"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="flex items-center gap-2 pb-3 mb-3 border-b border-[var(--border)] font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
        <FiBookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
        <span>{isBn ? "সম্পর্কিত অন্যান্য পোস্ট" : "Related Articles"}</span>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {displayPosts.map((post) => {
          const title = isBn && post.title_bn ? post.title_bn : post.title_en;
          const href = isBn ? `/bn/blog/${post.slug}` : `/blog/${post.slug}`;
          const catName =
            isBn && post.categories?.name_bn ? post.categories.name_bn : post.categories?.name_en;

          return (
            <Link
              key={post.id}
              href={href}
              className="group block py-3 first:pt-0 last:pb-0 transition-colors"
            >
              {catName && (
                <span className="inline-block font-mono text-[10px] font-semibold text-[var(--accent-primary)] mb-1">
                  {catName}
                </span>
              )}
              <h5 className="font-display text-xs sm:text-[13px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 leading-snug">
                {title}
              </h5>
              <div className="flex items-center gap-1.5 mt-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                <FiClock className="w-3 h-3" aria-hidden="true" />
                <span>
                  {post.read_time_min} {isBn ? "মিনিট" : "min read"}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
