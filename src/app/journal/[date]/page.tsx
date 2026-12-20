import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getJournalEntryByDate } from "@/lib/blog";
import ArticleContent from "@/components/blog/ArticleContent";
import type { LogMood } from "@/types/blog";

export const revalidate = 60; // ISR — 60 seconds

const MOOD_CONFIG: Record<LogMood, { emoji: string; label: string }> = {
  productive: { emoji: "🚀", label: "Productive day" },
  learning: { emoji: "📚", label: "Learning mode" },
  breakthrough: { emoji: "💡", label: "Breakthrough!" },
  stuck: { emoji: "😤", label: "Hit a wall" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  const { date } = await params;
  const entry = await getJournalEntryByDate(date);
  if (!entry) return { title: "Journal Entry Not Found" };

  const base = "https://zahidhasantonmoy.vercel.app";
  const ogImageUrl = `${base}/journal/${date}/opengraph-image`;
  const title = `${entry.title} | Dev Journal — Zahid Hasan Tonmoy`;
  const description = `Development journal entry for ${date} — ${entry.mood} day working with ${(entry.tech_stack ?? []).join(", ")}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${base}/journal/${date}`,
      type: "article",
      publishedTime: entry.log_date,
      authors: ["Zahid Hasan Tonmoy"],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: entry.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: `${base}/journal/${date}`,
    },
  };
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const entry = await getJournalEntryByDate(date);
  if (!entry) notFound();

  const mood = MOOD_CONFIG[entry.mood] ?? MOOD_CONFIG.learning;
  const displayDate = new Date(entry.log_date).toLocaleDateString("en-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // JSON-LD Article schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: entry.title,
    description: `Development journal entry for ${date} — ${entry.mood} day working with ${(entry.tech_stack ?? []).join(", ")}.`,
    datePublished: entry.log_date,
    dateModified: entry.created_at || entry.log_date,
    author: {
      "@type": "Person",
      name: "Zahid Hasan Tonmoy",
      url: "https://zahidhasantonmoy.vercel.app",
    },
    publisher: {
      "@type": "Person",
      name: "Zahid Hasan Tonmoy",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://zahidhasantonmoy.vercel.app/journal/${date}`,
    },
    inLanguage: "en",
  };

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="max-w-3xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-8">
          <Link href="/" className="hover:text-[var(--accent-primary)] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/journal" className="hover:text-[var(--accent-primary)] transition-colors">Journal</Link>
          <span>/</span>
          <span className="text-[var(--text-primary)]">{date}</span>
        </nav>

        {/* Header */}
        <div className="mb-8 pb-8 border-b border-[var(--border)]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-sm text-[var(--text-secondary)]">{mood.label}</span>
            <span className="text-[var(--border-strong)]">·</span>
            <span className="text-sm font-mono text-[var(--text-muted)]">{displayDate}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-4">
            {entry.title}
          </h1>

          {/* Tech stack */}
          {entry.tech_stack && entry.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {entry.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Content — show Bengali toggle if available */}
        {entry.content_bn && (
          <div className="flex gap-2 mb-6">
            <span className="text-xs px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              🇬🇧 English
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">
              🇧🇩 বাংলা (below)
            </span>
          </div>
        )}

        <ArticleContent content={entry.content_en ?? ""} />

        {/* Bangla content section */}
        {entry.content_bn && (
          <div className="mt-12 pt-8 border-t border-dashed border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg">🇧🇩</span>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">বাংলায় পড়ুন</h2>
            </div>
            <ArticleContent content={entry.content_bn} />
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:underline transition"
          >
            ← All Journal Entries
          </Link>
        </div>
      </article>
    </main>
  );
}
