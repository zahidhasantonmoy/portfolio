import Link from "next/link";
import { FiCalendar, FiClock, FiArrowUpRight } from "react-icons/fi";
import type { Post } from "@/types/blog";

interface BlogCardProps {
  post: Post;
  lang?: "en" | "bn";
  featured?: boolean;
}

export default function BlogCard({ post, lang = "en", featured = false }: BlogCardProps) {
  const title = lang === "bn" && post.title_bn ? post.title_bn : post.title_en;
  const excerpt = lang === "bn" && post.excerpt_bn ? post.excerpt_bn : post.excerpt_en;
  const href = lang === "bn" ? `/bn/blog/${post.slug}` : `/blog/${post.slug}`;

  const publishDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-BD", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  if (featured) {
    return (
      <Link
        href={href}
        className="group grid grid-cols-1 lg:grid-cols-12 surface-card rounded-3xl overflow-hidden hover:border-[var(--accent-primary)]/50 transition-all duration-300"
      >
        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-[var(--bg-surface-elevated)]">
          {post.cover_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.cover_image_url}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm font-mono text-[var(--text-muted)]">
              Featured Article
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/20">
                {lang === "bn" ? "সর্বশেষ" : "Latest"}
              </span>
              {post.categories && (
                <span
                  className="text-[11px] px-2.5 py-0.5 rounded-full text-white font-medium"
                  style={{ backgroundColor: post.categories.color || "var(--accent-primary)" }}
                >
                  {lang === "bn" && post.categories.name_bn
                    ? post.categories.name_bn
                    : post.categories.name_en}
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug mb-3">
              {title}
            </h2>

            {excerpt && (
              <p className="text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed mb-6">
                {excerpt}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-3">
              {publishDate && (
                <span className="inline-flex items-center gap-1">
                  <FiCalendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {publishDate}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <FiClock className="w-3.5 h-3.5" aria-hidden="true" />
                {post.read_time_min} {lang === "bn" ? "মিনিট" : "min read"}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
              {lang === "bn" ? "পড়ুন" : "Read"}
              <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex flex-col h-full surface-card rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-elevated)]">
        {post.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image_url}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[var(--text-muted)]">
            Article
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        {post.categories && (
          <span
            className="self-start text-[11px] px-2.5 py-0.5 rounded-full text-white font-medium mb-3"
            style={{ backgroundColor: post.categories.color || "var(--accent-primary)" }}
          >
            {lang === "bn" && post.categories.name_bn
              ? post.categories.name_bn
              : post.categories.name_en}
          </span>
        )}

        <h2 className="font-bold text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 mb-2 leading-snug">
          {title}
        </h2>

        {excerpt && (
          <p className="text-sm text-[var(--text-secondary)] line-clamp-2 flex-1 mb-4 leading-relaxed">
            {excerpt}
          </p>
        )}

        <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)] mt-auto">
          <span className="inline-flex items-center gap-1">
            <FiCalendar className="w-3 h-3" aria-hidden="true" />
            {publishDate}
          </span>
          <span className="inline-flex items-center gap-1">
            <FiClock className="w-3 h-3" aria-hidden="true" />
            {post.read_time_min} {lang === "bn" ? "মিনিট" : "min read"}
          </span>
        </div>
      </div>
    </Link>
  );
}
