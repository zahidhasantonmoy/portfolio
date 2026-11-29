import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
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
    ? new Date(post.published_at).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  if (featured) {
    return (
      <Link
        href={href}
        className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-12 border-b border-[var(--border)]"
      >
        <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)]">
          {post.cover_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.cover_image_url}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">
              FEATURED ARTICLE
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent-primary)] font-semibold uppercase">
              {lang === "bn" ? "সর্বশেষ প্রকাশনা" : "Lead Story"}
            </span>
            {post.categories && (
              <>
                <span>&middot;</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: post.categories.color || "var(--accent-primary)" }}
                  />
                  {lang === "bn" && post.categories.name_bn
                    ? post.categories.name_bn
                    : post.categories.name_en}
                </span>
              </>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-[1.15]">
            {title}
          </h2>

          {excerpt && (
            <p className="text-sm sm:text-base text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
              {excerpt}
            </p>
          )}

          <div className="pt-3 flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
            <span>
              {publishDate} &middot; {post.read_time_min} {lang === "bn" ? "মিনিট" : "min read"}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
              {lang === "bn" ? "পড়ুন" : "Read article"}
              <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} className="group flex flex-col h-full">
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-surface)] mb-4">
        {post.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image_url}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">
            ARTICLE
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)] mb-2">
        {post.categories ? (
          <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: post.categories.color || "var(--accent-primary)" }}
            />
            {lang === "bn" && post.categories.name_bn
              ? post.categories.name_bn
              : post.categories.name_en}
          </span>
        ) : (
          <span>{lang === "bn" ? "আর্টিকেল" : "Engineering"}</span>
        )}
        <span>{post.read_time_min} {lang === "bn" ? "মিনিট" : "min"}</span>
      </div>

      <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 leading-snug mb-2">
        {title}
      </h2>

      {excerpt && (
        <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4 flex-1">
          {excerpt}
        </p>
      )}

      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)] mt-auto">
        <span>{publishDate}</span>
        <span className="text-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
          {lang === "bn" ? "পড়ুন" : "Read"}
          <FiArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
