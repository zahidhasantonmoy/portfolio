import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, getCategories } from "@/lib/blog";
import LiveBlogList from "@/components/blog/LiveBlogList";
import NewsletterSection from "@/components/NewsletterSection";

export const revalidate = 60; // ISR — 60 seconds for fast scheduled post publication

export const metadata: Metadata = {
  title: "Blog | Zahid Hasan Tonmoy - MERN, AI & Web Engineering",
  description:
    "Technical articles, in-depth tutorials, and architectural notes on MERN Stack, Next.js, TypeScript, AI Agents, Python Machine Learning, and Cloud Development by Zahid Hasan Tonmoy.",
  keywords: [
    "MERN Stack Tutorial",
    "Next.js 14",
    "React",
    "Node.js",
    "TypeScript",
    "AI Agent Development",
    "Python Machine Learning",
    "Zahid Hasan Tonmoy",
    "Software Engineering Blog",
    "Web Development Bangladesh"
  ],
  openGraph: {
    title: "Blog | Zahid Hasan Tonmoy - MERN, AI & Web Engineering",
    description: "Technical blog on MERN Stack, Next.js, AI Agents, Machine Learning, and Modern Web Architecture.",
    url: "https://zahidhasantonmoy.vercel.app/blog",
    type: "website",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zahid Hasan Tonmoy's Technical Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Zahid Hasan Tonmoy - MERN, AI & Web Engineering",
    description: "Technical blog on MERN Stack, Next.js, AI Agents, Machine Learning, and Modern Web Architecture.",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app/blog",
    languages: {
      en: "https://zahidhasantonmoy.vercel.app/blog",
      bn: "https://zahidhasantonmoy.vercel.app/bn/blog",
    },
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;

  const [posts, categories] = await Promise.all([
    getPublishedPosts({ limit: 100 }),
    getCategories(),
  ]);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Zahid Hasan Tonmoy's Technical Blog",
            description: "Technical articles on MERN Stack, Next.js, TypeScript, AI Agents, and Machine Learning.",
            url: "https://zahidhasantonmoy.vercel.app/blog",
            isPartOf: {
              "@type": "WebSite",
              name: "Zahid Hasan Tonmoy's Portfolio",
              url: "https://zahidhasantonmoy.vercel.app"
            }
          })
        }}
      />
      {/* Unified Minimal Editorial Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-12 border-b border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
              Engineering &amp; AI Blog
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
              Thoughts, tutorials &amp;{" "}
              <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                dev notes.
              </span>
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Practical articles on MERN, Next.js, AI Agents, Python ML, and growth engineering.
            </p>
          </div>
          <Link
            href="/bn/blog"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors w-fit flex-shrink-0"
          >
            বাংলায় পড়ুন →
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Real-time Search, Category Pills & Filtered Posts Grid */}
        <LiveBlogList
          initialPosts={posts}
          categories={categories}
          lang="en"
          initialCategory={category}
          initialSearch={search}
        />

        {/* Journal CTA */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[var(--text-secondary)] text-sm sm:text-base">
            Looking for daily build notes? Check out my Development Journal.
          </p>
          <Link href="/journal" className="btn-ghost rounded-full text-sm px-5 py-2.5 w-fit flex-shrink-0">
            View Dev Journal →
          </Link>
        </div>
      </div>

      <NewsletterSection />
    </main>
  );
}
