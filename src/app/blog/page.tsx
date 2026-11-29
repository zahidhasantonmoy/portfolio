import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, getCategories } from "@/lib/blog";
import LiveBlogList from "@/components/blog/LiveBlogList";
import { FiBookOpen, FiGlobe, FiArrowRight } from "react-icons/fi";

export const revalidate = 60;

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
    "Web Development Bangladesh",
  ],
  openGraph: {
    title: "Blog | Zahid Hasan Tonmoy - MERN, AI & Web Engineering",
    description:
      "Technical blog on MERN Stack, Next.js, AI Agents, Machine Learning, and Modern Web Architecture.",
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
    description:
      "Technical blog on MERN Stack, Next.js, AI Agents, Machine Learning, and Modern Web Architecture.",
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
    <main
      className="min-h-screen pt-24 pb-20"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Zahid Hasan Tonmoy's Technical Blog",
            description:
              "Technical articles on MERN Stack, Next.js, TypeScript, AI Agents, and Machine Learning.",
            url: "https://zahidhasantonmoy.vercel.app/blog",
            isPartOf: {
              "@type": "WebSite",
              name: "Zahid Hasan Tonmoy's Portfolio",
              url: "https://zahidhasantonmoy.vercel.app",
            },
          }),
        }}
      />

      {/* Editorial Hero Header */}
      <section className="relative py-12 sm:py-16 px-4 border-b border-[var(--border)] overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-15"
          style={{ background: "radial-gradient(ellipse, var(--accent-primary), transparent 70%)" }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
            <span className="section-eyebrow">
              <FiBookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Engineering &amp; AI Blog
            </span>
            <Link
              href="/bn/blog"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <FiGlobe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>বাংলায় পড়ুন</span>
            </Link>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
            Thoughts, Tutorials &amp; <span className="gradient-text">Dev Notes</span>
          </h1>
          <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Practical guides on MERN Stack, Next.js, AI Agents, Python ML, and scalable web architecture — written from real engineering builds.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <LiveBlogList
          initialPosts={posts}
          categories={categories}
          lang="en"
          initialCategory={category}
          initialSearch={search}
        />

        {/* Dev Journal Banner */}
        <div className="mt-16 surface-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-base font-bold text-[var(--text-primary)]">
              Looking for bite-sized daily engineering logs?
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              Explore my Development Journal for daily experiments, debugging notes, and breakthroughs.
            </p>
          </div>
          <Link href="/journal" className="btn-ghost whitespace-nowrap text-sm">
            <span>View Dev Journal</span>
            <FiArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
