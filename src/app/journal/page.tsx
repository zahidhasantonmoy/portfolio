import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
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

const MOOD_LABELS: Record<LogMood, { label: string; dot: string }> = {
  productive: { label: "Productive", dot: "bg-emerald-500" },
  learning: { label: "Learning", dot: "bg-violet-500" },
  breakthrough: { label: "Breakthrough", dot: "bg-amber-500" },
  stuck: { label: "Debugging", dot: "bg-rose-500" },
};

export default async function JournalPage() {
  const entries = await getJournalEntries(30);

  return (
    <main
      className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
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

      <div className="max-w-4xl mx-auto">
        {/* Editorial Masthead */}
        <header className="pb-10 border-b border-[var(--border)] mb-10">
          <span className="section-eyebrow mb-3">Field Notes</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            Development Journal
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Raw, honest engineering logs — what I shipped, what broke in production, and the architectural lessons learned along the way.
          </p>
        </header>

        {entries.length === 0 ? (
          <div className="py-16 text-center border-b border-[var(--border)]">
            <p className="font-display text-lg font-semibold text-[var(--text-primary)] mb-1">
              No journal entries yet
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Check back soon for new daily engineering logs.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {entries.map((entry) => {
              const mood = MOOD_LABELS[entry.mood] ?? MOOD_LABELS.learning;
              const date = new Date(entry.log_date).toLocaleDateString("en-BD", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              });

              return (
                <Link
                  key={entry.id}
                  href={`/journal/${entry.log_date}`}
                  className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-[var(--bg-surface)]/70 transition-colors px-3 -mx-3 rounded-xl"
                >
                  <span className="md:col-span-3 font-mono text-xs text-[var(--text-muted)]">
                    {date}
                  </span>

                  <div className="md:col-span-7 space-y-2">
                    <h2 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {entry.title}
                    </h2>
                    {entry.tech_stack && entry.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        {entry.tech_stack.map((tech: string) => (
                          <span key={tech}>#{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-2 flex items-center md:justify-end gap-2 font-mono text-xs text-[var(--text-secondary)]">
                    <span className={`w-2 h-2 rounded-full ${mood.dot}`} />
                    <span>{mood.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]" />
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
