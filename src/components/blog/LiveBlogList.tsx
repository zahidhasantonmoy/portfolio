"use client";

import { useState, useMemo, useEffect, useTransition } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import type { Post, Category } from "@/types/blog";
import BlogCard from "@/components/blog/BlogCard";

interface LiveBlogListProps {
  initialPosts: Post[];
  categories: Category[];
  lang?: "en" | "bn";
  initialCategory?: string;
  initialSearch?: string;
}

export default function LiveBlogList({
  initialPosts,
  categories,
  lang = "en",
  initialCategory = "",
  initialSearch = "",
}: LiveBlogListProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      const q = params.get("search");
      if (cat) setSelectedCategory(cat);
      if (q) setSearchQuery(q);
    }
  }, []);

  const updateUrl = (cat: string, q: string) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (cat) params.set("category", cat);
    if (q.trim()) params.set("search", q.trim());
    const newUrl = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;
    window.history.replaceState({}, "", newUrl);
  };

  const handleCategoryClick = (catSlug: string) => {
    const nextCat = selectedCategory === catSlug ? "" : catSlug;
    startTransition(() => {
      setSelectedCategory(nextCat);
      updateUrl(nextCat, searchQuery);
    });
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    updateUrl(selectedCategory, val);
  };

  const handleResetAll = () => {
    setSearchQuery("");
    setSelectedCategory("");
    updateUrl("", "");
  };

  const basePosts = useMemo(() => {
    if (lang === "bn") return initialPosts.filter((p) => p.title_bn || p.content_bn);
    return initialPosts;
  }, [initialPosts, lang]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of categories) counts[cat.slug] = 0;
    for (const post of basePosts) {
      if (post.categories?.slug && counts[post.categories.slug] !== undefined) {
        counts[post.categories.slug]++;
      }
    }
    return counts;
  }, [categories, basePosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return basePosts.filter((post) => {
      if (selectedCategory && post.categories?.slug !== selectedCategory) return false;
      if (q) {
        const hay = [
          post.title_en,
          post.title_bn,
          post.excerpt_en,
          post.excerpt_bn,
          post.categories?.name_en,
          post.categories?.name_bn,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [basePosts, selectedCategory, searchQuery]);

  const showFeatured = !selectedCategory && !searchQuery.trim() && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="space-y-10">
      {/* Inline Editorial Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleCategoryClick("")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
              !selectedCategory
                ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            }`}
          >
            {lang === "bn" ? "সবগুলো" : "All"} ({basePosts.length})
          </button>

          {categories.map((cat) => {
            const count = categoryCounts[cat.slug] ?? 0;
            if (count === 0) return null;
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  isSelected
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                }`}
              >
                {lang === "bn" && cat.name_bn ? cat.name_bn : cat.name_en} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <FiSearch
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={lang === "bn" ? "আর্টিকেল খুঁজুন..." : "Search articles..."}
            aria-label={lang === "bn" ? "আর্টিকেল খুঁজুন" : "Search articles"}
            className="input-field pl-10 pr-9 py-2 text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="py-16 text-center border-b border-[var(--border)]">
          <p className="font-display text-lg font-semibold text-[var(--text-primary)] mb-2">
            {lang === "bn" ? "কোনো আর্টিকেল পাওয়া যায়নি" : "No articles match your filter"}
          </p>
          <p className="text-sm text-[var(--text-secondary)] mb-5">
            {lang === "bn"
              ? "অন্য কোনো কীওয়ার্ড বা ক্যাটাগরি চেষ্টা করুন।"
              : "Try another search query or reset filters."}
          </p>
          <button type="button" onClick={handleResetAll} className="btn-ghost text-xs">
            {lang === "bn" ? "সব আর্টিকেল দেখুন" : "Reset filters"}
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {featuredPost && <BlogCard post={featuredPost} lang={lang} featured />}

          {gridPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {gridPosts.map((post) => (
                <BlogCard key={post.id} post={post} lang={lang} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
