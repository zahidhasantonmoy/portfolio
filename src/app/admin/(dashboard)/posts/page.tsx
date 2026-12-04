import { sql } from "@/lib/db";
import Link from "next/link";
import PostStatusToggle from "./PostStatusToggle";
import { FaEye, FaHeart } from "react-icons/fa";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  const posts = status
    ? await sql`
        SELECT p.id, p.title_en, p.slug, p.status, p.post_type, p.published_at, p.created_at,
               COALESCE(p.views, 0) as views, COALESCE(p.likes, 0) as likes, p.read_time_min,
               c.name_en as cat_name
        FROM posts p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.status = ${status}
        ORDER BY p.created_at DESC
      `.catch(() => [])
    : await sql`
        SELECT p.id, p.title_en, p.slug, p.status, p.post_type, p.published_at, p.created_at,
               COALESCE(p.views, 0) as views, COALESCE(p.likes, 0) as likes, p.read_time_min,
               c.name_en as cat_name
        FROM posts p
        LEFT JOIN categories c ON p.category_id = c.id
        ORDER BY p.created_at DESC
      `.catch(() => []);

  return (
    <div className="max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            Blog Posts
          </h1>
          <p className="text-[var(--text-muted)] text-sm mt-1">
            {posts?.length ?? 0} total articles
          </p>
        </div>
        <Link href="/admin/posts/new" className="btn-primary text-sm self-start sm:self-auto">
          + New Post
        </Link>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {["all", "published", "draft", "scheduled"].map((s) => {
          const active = s === "all" ? !status : status === s;
          return (
            <Link
              key={s}
              href={s === "all" ? "/admin/posts" : `/admin/posts?status=${s}`}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold capitalize whitespace-nowrap transition border ${
                active
                  ? "bg-[#0077B6] border-[#0077B6] text-white dark:bg-[#00B4D8] dark:border-[#00B4D8] dark:text-[#020520]"
                  : "bg-[var(--bg-surface)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]"
              }`}
            >
              {s}
            </Link>
          );
        })}
      </div>

      <div className="ocean-card rounded-3xl overflow-hidden">
        {(posts ?? []).length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[var(--text-secondary)] font-medium">No posts yet</p>
            <Link
              href="/admin/posts/new"
              className="mt-3 inline-block text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Create your first post →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface-soft)]">
                  <th className="text-left px-6 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Title
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Type
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Status
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Engagement
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] uppercase">
                    Date
                  </th>
                  <th className="px-4 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {(posts ?? []).map((post: any) => (
                  <tr key={post.id} className="hover:bg-[var(--bg-surface-soft)] transition">
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {post.title_en}
                      </p>
                      <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                        /blog/{post.slug}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs text-[var(--text-secondary)] capitalize">
                        {post.post_type}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <PostStatusToggle postId={post.id} initialStatus={post.status} />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                        <span className="flex items-center gap-1">
                          <FaEye className="text-[var(--accent-primary)] text-[11px]" />
                          {post.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaHeart className="text-rose-500 text-[11px]" />
                          {post.likes}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {post.published_at
                          ? new Date(post.published_at).toLocaleDateString("en-BD")
                          : new Date(post.created_at).toLocaleDateString("en-BD")}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          View ↗
                        </Link>
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                        >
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
