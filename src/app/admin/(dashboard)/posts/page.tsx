import { sql } from "@/lib/db";
import Link from "next/link";
import PostStatusToggle from "./PostStatusToggle";
import { FaEye, FaHeart } from "react-icons/fa";
import { FiPlus, FiExternalLink, FiEdit2, FiFileText } from "react-icons/fi";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  let posts;
  if (status) {
    posts = await sql`
      SELECT p.id, p.title_en, p.slug, p.status, p.post_type, p.published_at, p.created_at,
             COALESCE(p.views, 0) as views, COALESCE(p.likes, 0) as likes, p.read_time_min,
             c.name_en as cat_name
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.status = ${status}
      ORDER BY p.created_at DESC
    `;
  } else {
    posts = await sql`
      SELECT p.id, p.title_en, p.slug, p.status, p.post_type, p.published_at, p.created_at,
             COALESCE(p.views, 0) as views, COALESCE(p.likes, 0) as likes, p.read_time_min,
             c.name_en as cat_name
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.id
      ORDER BY p.created_at DESC
    `;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Blog Posts
          </h1>
          <p className="text-[var(--text-secondary)] text-sm mt-1">
            {posts?.length ?? 0} article{(posts?.length ?? 0) === 1 ? "" : "s"} in view
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary self-start sm:self-auto text-sm">
          <FiPlus className="w-4 h-4" aria-hidden="true" />
          <span>New Post</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {["all", "published", "draft", "scheduled"].map((s) => {
          const active = s === "all" ? !status : status === s;
          return (
            <Link
              key={s}
              href={s === "all" ? "/admin/posts" : `/admin/posts?status=${s}`}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium capitalize whitespace-nowrap border transition-colors ${
                active
                  ? "text-white border-transparent"
                  : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
              style={
                active
                  ? { background: "linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))" }
                  : undefined
              }
            >
              {s}
            </Link>
          );
        })}
      </div>

      {/* Posts Table */}
      <div className="surface-card rounded-2xl overflow-hidden">
        {(posts ?? []).length === 0 ? (
          <div className="py-16 text-center px-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center mb-4">
              <FiFileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-base font-semibold text-[var(--text-primary)]">No posts found</p>
            <p className="text-sm text-[var(--text-secondary)] mt-1 mb-5">
              Start writing your next technical guide or tutorial.
            </p>
            <Link href="/admin/posts/new" className="btn-primary text-sm">
              Create your first post
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface-elevated)]/60">
                  <th className="text-left px-6 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Title</th>
                  <th className="text-left px-4 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Category</th>
                  <th className="text-left px-4 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Engagement</th>
                  <th className="text-left px-4 py-3.5 text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3.5 text-right text-[11px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {(posts ?? []).map((post: any) => (
                  <tr key={post.id} className="hover:bg-[var(--bg-surface-hover)]/40 transition-colors">
                    <td className="px-6 py-4 max-w-md">
                      <p className="text-sm font-semibold text-[var(--text-primary)] line-clamp-1">
                        {post.title_en}
                      </p>
                      <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5 truncate">
                        /blog/{post.slug}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs px-2.5 py-1 rounded-md bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text-secondary)]">
                        {post.cat_name || post.post_type}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <PostStatusToggle postId={post.id} initialStatus={post.status} />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)] font-mono">
                        <span className="inline-flex items-center gap-1">
                          <FaEye className="text-[var(--accent-primary)] text-[11px]" />
                          {post.views}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FaHeart className="text-rose-500 text-[11px]" />
                          {post.likes}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs text-[var(--text-muted)]">
                        {post.published_at
                          ? new Date(post.published_at).toLocaleDateString("en-BD")
                          : new Date(post.created_at).toLocaleDateString("en-BD")}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                        >
                          <FiExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          View
                        </Link>
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
                        >
                          <FiEdit2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
