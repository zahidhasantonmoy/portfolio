import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { sql } from "@/lib/db";
import PostEditor from "../PostEditor";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  const [categories, tags] = await Promise.all([
    sql`SELECT id, name_en, slug FROM categories ORDER BY name_en`.catch(() => []),
    sql`SELECT id, name_en, slug FROM tags ORDER BY name_en`.catch(() => []),
  ]);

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
            New Article
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Draft, translate (EN / বাংলা), optimize SEO, and schedule publication.
          </p>
        </div>
      </div>

      <div className="post-editor-scope">
        <PostEditor
          categories={categories as any[]}
          tags={tags as any[]}
          mode="create"
        />
      </div>
    </div>
  );
}
