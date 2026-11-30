import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { sql } from "@/lib/db";
import PostEditor from "../../PostEditor";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [posts, categories, tags, postTags] = await Promise.all([
    sql`SELECT * FROM posts WHERE id = ${id}`,
    sql`SELECT id, name_en, slug FROM categories ORDER BY name_en`,
    sql`SELECT id, name_en, slug FROM tags ORDER BY name_en`,
    sql`SELECT tag_id FROM post_tags WHERE post_id = ${id}`,
  ]);

  const post = posts[0];
  if (!post) notFound();

  const selectedTagIds = postTags.map((pt: any) => pt.tag_id);

  return (
    <div className="max-w-5xl space-y-6 pb-12">
      <div className="pb-6 border-b border-[var(--border)] space-y-2">
        <Link
          href="/admin/posts"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
        >
          <FiArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Articles</span>
        </Link>
        <div>
          <span className="section-eyebrow mb-1.5">Publishing / Editor</span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Edit Article
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1 truncate">
            {post.title_en}
          </p>
        </div>
      </div>

      <div className="post-editor-scope">
        <PostEditor
          post={post as any}
          categories={categories as any[]}
          tags={tags as any[]}
          selectedTagIds={selectedTagIds}
          mode="edit"
        />
      </div>
    </div>
  );
}
