import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import BlogCard from "@/components/blog/BlogCard";
import type { Post } from "@/types/blog";

interface HomeBlogPreviewProps {
  posts: Post[];
}

export default function HomeBlogPreview({ posts }: HomeBlogPreviewProps) {
  return (
    <section
      id="blog"
      className="py-16 sm:py-24 bg-[var(--bg-base)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              Latest Writing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Notes, guides &amp;{" "}
              <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                engineering logs.
              </span>
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors w-fit group"
          >
            <span>View All Posts</span>
            <ArrowRightIcon
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} lang="en" />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Technical articles &amp; daily dev notes
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Practical tutorials on Next.js, MERN Stack, AI Agents, Python ML, and growth engineering — in both English and বাংলা.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link href="/blog" className="btn-primary rounded-full text-sm px-5 py-2.5">
                Read Blog →
              </Link>
              <Link href="/journal" className="btn-ghost rounded-full text-sm px-5 py-2.5">
                Dev Journal
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
