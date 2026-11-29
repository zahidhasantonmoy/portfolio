"use client";

import { useState, useMemo, useEffect, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

  const handleClearSearch = () => {
    setSearchQuery("");
    updateUrl(selectedCategory, "");
  };

  const handleResetAll = () => {
    setSearchQuery("");
    setSelectedCategory("");
    updateUrl("", "");
  };

  const basePosts = useMemo(() => {
    if (lang === "bn") {
      return initialPosts.filter((p) => p.title_bn || p.content_bn);
    }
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
        const fields = [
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
        return fields.includes(q);
      }
      return true;
    });
  }, [basePosts, selectedCategory, searchQuery]);

  const showFeatured = !selectedCategory && !searchQuery.trim() && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="space-y-8">
      {/* Search + Filter Controls */}
      <div className="space-y-4">
        <div className="relative max-w-xl mx-auto">
          <FiSearch
            className="w-4 h-4 text-[var(--text-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={
              lang === "bn"
                ? "আর্টিকেল, টপিক বা ক্যাটাগরি খুঁজুন..."
                : "Search articles, topics, or keywords..."
            }
            aria-label={lang === "bn" ? "আর্টিকেল খুঁজুন" : "Search articles"}
            className="input-field pl-11 pr-10 py-3 rounded-2xl"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryClick("")}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                !selectedCategory
                  ? "text-white border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
              style={
                !selectedCategory
                  ? { background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))" }
                  : undefined
              }
            >
              {lang === "bn" ? "সবগুলো" : "All"}{" "}
              <span className="opacity-75 ml-1 font-mono text-[11px]">{basePosts.length}</span>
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
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                    isSelected
                      ? "text-white border-transparent"
                      : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                  style={
                    isSelected
                      ? { backgroundColor: cat.color || "var(--accent-primary)" }
                      : undefined
                  }
                >
                  {lang === "bn" && cat.name_bn ? cat.name_bn : cat.name_en}
                  <span className="opacity-75 ml-1.5 font-mono text-[11px]">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Summary when filtering */}
      {(selectedCategory || searchQuery.trim()) && (
        <div className="flex items-center justify-between text-xs sm:text-sm text-[var(--text-secondary)] pb-2 border-b border-[var(--border)]">
          <span>
            {lang === "bn"
              ? `${filteredPosts.length}টি আর্টিকেল পাওয়া গেছে`
              : `Showing ${filteredPosts.length} article${filteredPosts.length === 1 ? "" : "s"}`}
          </span>
          <button
            type="button"
            onClick={handleResetAll}
            className="text-[var(--accent-primary)] hover:underline font-medium"
          >
            {lang === "bn" ? "ফিল্টার মুছুন" : "Reset filters"}
          </button>
        </div>
      )}

      {/* Content */}
      {filteredPosts.length === 0 ? (
        <div className="surface-card rounded-2xl text-center py-16 px-6">
          <p className="text-lg font-semibold text-[var(--text-primary)] mb-2">
            {lang === "bn" ? "কোনো আর্টিকেল পাওয়া যায়নি" : "No articles matched your search"}
          </p>
          <p className="text-sm text-[var(--text-secondary)] mb-6">
            {lang === "bn"
              ? "অন্য কোনো কীওয়ার্ড বা ক্যাটাগরি দিয়ে চেষ্টা করুন।"
              : "Try another keyword or clear the active category filter."}
          </p>
          <button type="button" onClick={handleResetAll} className="btn-ghost text-sm">
            {lang === "bn" ? "সব আর্টিকেল দেখুন" : "View all articles"}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {featuredPost && <BlogCard post={featuredPost} lang={lang} featured />}

          {gridPosts.length > 0 && (
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="h-full"
                  >
                    <BlogCard post={post} lang={lang} />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>
      )}
    </div>
  );
}
