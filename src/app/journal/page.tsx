import type { Metadata } from "next";
import Link from "next/link";
import { getJournalEntries } from "@/lib/blog";
import type { LogMood } from "@/types/blog";

export const revalidate = 60;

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
  productive: { emoji: "🚀", label: "Productive", color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  learning: { emoji: "📚", label: "Learning", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  breakthrough: { emoji: "💡", label: "Breakthrough!", color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  stuck: { emoji: "⚡", label: "Debugging", color: "bg-rose-500/10 text-rose-500 border-rose-500/20" },
};

export default async function JournalPage() {
  const entries = await getJournalEntries(30);

  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}>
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
              url: "https://zahidhasantonmoy.vercel.app",
            },
          }),
        }}
      />

      {/* Header */}
      <section className="relative py-12 sm:py-16 px-4 border-b border-[var(--border)] overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="section-eyebrow mb-4">Development Journal</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
            Daily Learning <span className="gradient-text">Journal</span>
          </h1>
          <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Raw, honest notes from my daily coding journey — what I learned, what broke, and what clicked.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {entries.length === 0 ? (
          <div className="surface-card rounded-2xl text-center py-16 px-6">
            <p className="text-lg font-semibold text-[var(--text-primary)] mb-2">No journal entries yet</p>
            <p className="text-sm text-[var(--text-secondary)]">Check back soon for new engineering logs.</p>
          </div>
        ) : (
          <div className="space-y-4">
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
                  className="group block p-6 surface-card rounded-2xl hover:border-[var(--accent-primary)]/50 hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-[var(--text-muted)] mb-2">{date}</p>
                      <h2 className="font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition mb-3 text-lg">
                        {entry.title}
                      </h2>

                      {entry.tech_stack && entry.tech_stack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {entry.tech_stack.map((tech: string) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <span className={`self-start inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border ${mood.color}`}>
                      <span>{mood.emoji}</span>
                      <span>{mood.label}</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
