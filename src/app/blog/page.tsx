import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, getCategories } from "@/lib/blog";
import LiveBlogList from "@/components/blog/LiveBlogList";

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
      {/* Hero Header */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 bg-[#0C0E14] border-b border-[#232735] text-[#FAF9F6] overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141824] border border-[#232735] text-[#38BDF8] text-xs font-mono uppercase tracking-wider mb-5">
            <span>Engineering &amp; AI Blog</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAF9F6] mb-4 tracking-tight">
            Thoughts, Tutorials &amp;{" "}
            <span className="font-serif italic font-normal text-[#38BDF8]">Dev Notes</span>
          </h1>
          <p className="text-[#B4BCC8] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Practical insights on MERN Stack, Next.js, AI Agents, Python ML, and scalable web architecture — everything I&apos;m building and learning as an engineer. Also available in{" "}
            <Link href="/bn/blog" className="text-[#FAF9F6] font-semibold underline underline-offset-4 hover:text-[#38BDF8]">
              বাংলা
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Real-time Search, Category Pills & Filtered Posts Grid */}
        <LiveBlogList
          initialPosts={posts}
          categories={categories}
          lang="en"
          initialCategory={category}
          initialSearch={search}
        />

        {/* Journal CTA */}
        <div className="mt-16 p-7 ocean-card rounded-3xl text-center">
          <p className="text-[var(--text-secondary)] mb-4 text-sm sm:text-base">
            Looking for daily learning notes? Explore my Development Journal.
          </p>
          <Link href="/journal" className="btn-ghost text-sm">
            View Dev Journal →
          </Link>
        </div>
      </div>
    </main>
  );
}
