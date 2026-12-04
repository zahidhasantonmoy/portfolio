import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, getCategories } from "@/lib/blog";
import LiveBlogList from "@/components/blog/LiveBlogList";

export const revalidate = 60; // ISR — 60 seconds

export const metadata: Metadata = {
  title: "বাংলা টেক ব্লগ | জাহিদ হাসান তন্ময় - MERN ও AI ইঞ্জিনিয়ারিং",
  description:
    "MERN স্ট্যাক, Next.js, React, TypeScript, পাইথন মেশিন লার্নিং ও এআই এজেন্ট ডেভেলপমেন্ট সহ আধুনিক ওয়েব প্রযুক্তির উপর বাংলায় গভীর টেকনিক্যাল আর্টিকেল ও টিউটোরিয়াল।",
  keywords: [
    "বাংলা ব্লগ",
    "প্রোগ্রামিং টিউটোরিয়াল বাংলা",
    "MERN Stack Bangla",
    "Next.js Bangla Tutorial",
    "React বাংলা",
    "মেশিন লার্নিং বাংলা",
    "জাহিদ হাসান তন্ময়",
    "ওয়েব ডেভেলপমেন্ট বাংলাদেশ"
  ],
  openGraph: {
    title: "বাংলা টেক ব্লগ | জাহিদ হাসান তন্ময় - MERN ও AI ইঞ্জিনিয়ারিং",
    description: "MERN স্ট্যাক, Next.js, React, TypeScript, পাইথন মেশিন লার্নিং ও এআই এজেন্ট ডেভেলপমেন্ট সহ আধুনিক ওয়েব প্রযুক্তির উপর বাংলায় টেকনিক্যাল আর্টিকেল।",
    url: "https://zahidhasantonmoy.vercel.app/bn/blog",
    type: "website",
    locale: "bn_BD",
    images: [
      {
        url: "https://zahidhasantonmoy.vercel.app/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "জাহিদ হাসান তন্ময় — বাংলা টেক ব্লগ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলা টেক ব্লগ | জাহিদ হাসান তন্ময় - MERN ও AI ইঞ্জিনিয়ারিং",
    description: "MERN স্ট্যাক, Next.js, React, TypeScript, মেশিন লার্নিং ও এআই এজেন্ট ডেভেলপমেন্টের উপর বাংলায় টেকনিক্যাল আর্টিকেল।",
    images: ["https://zahidhasantonmoy.vercel.app/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://zahidhasantonmoy.vercel.app/bn/blog",
    languages: {
      bn: "https://zahidhasantonmoy.vercel.app/bn/blog",
      en: "https://zahidhasantonmoy.vercel.app/blog",
    },
  },
};

export default async function BnBlogPage() {
  const [posts, categories] = await Promise.all([
    getPublishedPosts({ limit: 100 }),
    getCategories(),
  ]);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Hero Header */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#0096C7] text-white overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-[#90E0EF]/40 text-[#CAF0F8] text-xs font-mono uppercase tracking-wider mb-5">
            <span>বাংলা ইঞ্জিনিয়ারিং ব্লগ</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            প্রযুক্তি ও ইঞ্জিনিয়ারিং{" "}
            <span className="text-[#90E0EF]">নোটস</span>
          </h1>
          <p className="text-[#CAF0F8]/90 text-base sm:text-lg max-w-2xl mx-auto mb-6">
            MERN স্ট্যাক, Next.js, AI এজেন্টস, পাইথন মেশিন লার্নিং ও স্কেলেবল ওয়েব আর্কিটেকচার — বাস্তব প্রজেক্টের অভিজ্ঞতা বাংলায়।
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold text-white border border-white/25 transition"
          >
            Read in English →
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <LiveBlogList
          initialPosts={posts}
          categories={categories}
          lang="bn"
        />
      </div>
    </main>
  );
}
