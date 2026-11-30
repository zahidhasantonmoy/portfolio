import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import { getJournalEntryByDate } from "@/lib/blog";
import ArticleContent from "@/components/blog/ArticleContent";
import type { LogMood } from "@/types/blog";

export const revalidate = 60;

const MOOD_CONFIG: Record<LogMood, { label: string }> = {
  productive: { label: "Productive Day" },
  learning: { label: "Learning Mode" },
  breakthrough: { label: "Breakthrough" },
  stuck: { label: "Debugging Wall" },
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
  const displayDate = new Date(entry.log_date).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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
    <main
      className="min-h-screen pt-28 sm:pt-32 pb-24"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] mb-8"
        >
          <Link href="/" className="hover:text-[var(--accent-primary)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/journal" className="hover:text-[var(--accent-primary)] transition-colors">
            Dev Journal
          </Link>
          <span>/</span>
          <span className="text-[var(--text-primary)] font-semibold">{date}</span>
        </nav>

        {/* Masthead */}
        <header className="mb-10 pb-8 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              {mood.label}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
              <FiCalendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{displayDate}</span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12] mb-5">
            {entry.title}
          </h1>

          {entry.tech_stack && entry.tech_stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {entry.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg border border-[var(--border)] text-[var(--text-secondary)]"
                  style={{ background: "var(--bg-surface)" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Bilingual indicator */}
        {entry.content_bn && (
          <div className="flex flex-wrap gap-2 mb-6 font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
              English Edition
            </span>
            <span
              className="px-2.5 py-1 rounded-lg border border-[var(--border)] text-[var(--text-secondary)]"
              style={{ background: "var(--bg-surface)" }}
            >
              বাংলা অনুবাদ নিচে দেওয়া আছে
            </span>
          </div>
        )}

        {/* English Log Body */}
        <div
          className="rounded-3xl border border-[var(--border)] p-6 sm:p-9 shadow-card"
          style={{ background: "var(--bg-surface)" }}
        >
          <ArticleContent content={entry.content_en ?? ""} />
        </div>

        {/* Bangla Log Body */}
        {entry.content_bn && (
          <section
            className="mt-10 rounded-3xl border border-[var(--border)] p-6 sm:p-9 shadow-card"
            style={{ background: "var(--bg-surface)" }}
          >
            <div className="pb-4 mb-6 border-b border-[var(--border)]">
              <span className="section-eyebrow mb-1.5">বাংলা সংস্করণ</span>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                বাংলায় পড়ুন
              </h2>
            </div>
            <ArticleContent content={entry.content_bn} />
          </section>
        )}

        {/* Footer Back Link */}
        <div className="mt-12 pt-6 border-t border-[var(--border)]">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            <FiArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Journal Entries</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
