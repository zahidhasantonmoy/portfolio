import Link from "next/link";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import type { Post } from "@/types/blog";

interface RelatedPostsProps {
  posts: Post[];
  lang?: "en" | "bn";
}

export default function RelatedPosts({ posts, lang = "en" }: RelatedPostsProps) {
  if (!posts || posts.length === 0) return null;

  const isBn = lang === "bn";

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <span className="section-eyebrow">
          {isBn ? "আরও পড়ুন" : "Continue Reading"}
        </span>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {posts.map((post) => {
          const title = isBn && post.title_bn ? post.title_bn : post.title_en;
          const href = isBn ? `/bn/blog/${post.slug}` : `/blog/${post.slug}`;

          return (
            <Link
              key={post.id}
              href={href}
              className="group p-5 rounded-2xl border border-[var(--border)] hover:border-[var(--accent-primary)]/50 transition-all shadow-card flex flex-col justify-between gap-4"
              style={{ background: "var(--bg-surface)" }}
            >
              <h4 className="font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 text-sm sm:text-[15px] leading-snug">
                {title}
              </h4>
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] pt-3 border-t border-[var(--border)]">
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="w-3 h-3" aria-hidden="true" />
                  <span>
                    {post.read_time_min} {isBn ? "মিনিট" : "min read"}
                  </span>
                </span>
                <FiArrowUpRight
                  className="w-3.5 h-3.5 text-[var(--accent-primary)] opacity-60 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
