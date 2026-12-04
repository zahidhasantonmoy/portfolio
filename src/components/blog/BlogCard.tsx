import Link from "next/link";
import type { Post } from "@/types/blog";

interface BlogCardProps {
  post: Post;
  lang?: "en" | "bn";
}

export default function BlogCard({ post, lang = "en" }: BlogCardProps) {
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

  return (
    <Link
      href={href}
      className="ocean-card group flex flex-col rounded-3xl overflow-hidden h-full focus-ring"
    >
      {post.cover_image_url ? (
        <div className="h-44 overflow-hidden bg-[var(--bg-surface-soft)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover_image_url}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="h-44 bg-gradient-to-br from-[#CAF0F8] via-[#90E0EF]/60 to-[#00B4D8]/30 dark:from-[#03045E] dark:to-[#0077B6]/50 flex items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-white/70 dark:bg-[#03045E]/70 text-[#03045E] dark:text-[#CAF0F8] font-bold">
            Article
          </span>
        </div>
      )}

      <div className="flex flex-col flex-1 p-5">
        {post.categories && (
          <span className="self-start font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#CAF0F8] text-[#03045E] dark:bg-[#0077B6]/35 dark:text-[#CAF0F8] font-semibold mb-3">
            {lang === "bn" && post.categories.name_bn
              ? post.categories.name_bn
              : post.categories.name_en}
          </span>
        )}

        <h2 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition line-clamp-2 mb-2 leading-snug">
          {title}
        </h2>

        {excerpt && (
          <p className="text-sm text-[var(--text-secondary)] line-clamp-2 flex-1 mb-4">
            {excerpt}
          </p>
        )}

        <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] pt-3 border-t border-[var(--border)] mt-auto">
          <span>{publishDate}</span>
          <span>{post.read_time_min} min read</span>
        </div>
      </div>
    </Link>
  );
}
