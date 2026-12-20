import type { Metadata } from "next";
import Link from "next/link";
import { getJournalEntries } from "@/lib/blog";
import type { LogMood } from "@/types/blog";

export const revalidate = 60; // ISR — 60 seconds

export const metadata: Metadata = {
  title: "Dev Journal | Zahid Hasan Tonmoy — Daily Developer Logs",
  description:
    "Daily development journal — what I'm learning, building, debugging, and architecting every day as a Full Stack & AI Agent Developer.",
  openGraph: {
    title: "Dev Journal | Zahid Hasan Tonmoy",
    description:
      "Daily development journal — what I'm learning, building, debugging, and architecting every day as a Full Stack & AI Agent Developer.",
    url: "https://zahidhasantonmoy.vercel.app/journal",
    type: "website",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zahid Hasan Tonmoy — Dev Journal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Journal | Zahid Hasan Tonmoy",
    description:
      "Daily development journal — what I'm learning, building, debugging, and architecting every day.",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app/journal",
  },
};

const MOOD_CONFIG: Record<LogMood, { emoji: string; label: string; color: string }> = {
  productive: { emoji: "🚀", label: "Productive", color: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400" },
  learning: { emoji: "📚", label: "Learning", color: "bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400" },
  breakthrough: { emoji: "💡", label: "Breakthrough!", color: "bg-yellow-100 dark:bg-yellow-950/40 text-yellow-700 dark:text-yellow-400" },
  stuck: { emoji: "😤", label: "Stuck", color: "bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-400" },
};

export default async function JournalPage() {
  const entries = await getJournalEntries(30);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Development Journal | Zahid Hasan Tonmoy",
            description: "Daily development journal tracking learning progress, bugs, and breakthrough notes.",
            url: "https://zahidhasantonmoy.vercel.app/journal",
            isPartOf: {
              "@type": "WebSite",
              name: "Zahid Hasan Tonmoy's Portfolio",
              url: "https://zahidhasantonmoy.vercel.app"
            }
          })
        }}
      />
      {/* Unified Minimal Editorial Header */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-12 border-b border-[var(--border)]">
        <div className="space-y-2.5 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
            Development Journal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
            Daily learning{" "}
            <span className="font-serif italic font-normal text-[var(--accent-primary)]">
              journal.
            </span>
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Honest notes from daily building — what I learned, what broke, and what clicked.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {entries.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)]">
            <p className="text-sm text-[var(--text-muted)]">No journal entries yet.</p>
          </div>
        ) : (
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] divide-y divide-[var(--border)]">
            {entries.map((entry) => {
              const mood = MOOD_CONFIG[entry.mood] ?? MOOD_CONFIG.learning;
              const date = new Date(entry.log_date).toLocaleDateString("en-BD", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              });

              return (
                <Link
                  key={entry.id}
                  href={`/journal/${entry.log_date}`}
                  className="group block p-5 sm:p-6 hover:bg-[var(--bg-surface-soft)] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-xs text-[var(--text-muted)] mb-1.5">{date}</p>

                      <h2 className="font-display font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors mb-2.5 text-lg">
                        {entry.title}
                      </h2>

                      {entry.tech_stack && entry.tech_stack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {entry.tech_stack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${mood.color}`}>
                      <span>{mood.emoji}</span>
                      <span className="hidden sm:inline">{mood.label}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* CTA to Blog */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[var(--text-secondary)] text-sm sm:text-base">
            Want longer technical articles? Explore the main blog.
          </p>
          <Link
            href="/blog"
            className="btn-ghost rounded-full text-sm px-5 py-2.5 w-fit flex-shrink-0"
          >
            Read Blog →
          </Link>
        </div>
      </div>
    </main>
  );
}
