import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, getCategories } from "@/lib/blog";
import LiveBlogList from "@/components/blog/LiveBlogList";
import { FiBookOpen, FiGlobe } from "react-icons/fi";

export const revalidate = 60;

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
    "ওয়েব ডেভেলপমেন্ট বাংলাদেশ",
  ],
  openGraph: {
    title: "বাংলা টেক ব্লগ | জাহিদ হাসান তন্ময় - MERN ও AI ইঞ্জিনিয়ারিং",
    description:
      "MERN স্ট্যাক, Next.js, React, TypeScript, পাইথন মেশিন লার্নিং ও এআই এজেন্ট ডেভেলপমেন্ট সহ আধুনিক ওয়েব প্রযুক্তির উপর বাংলায় টেকনিক্যাল আর্টিকেল।",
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
    description:
      "MERN স্ট্যাক, Next.js, React, TypeScript, মেশিন লার্নিং ও এআই এজেন্ট ডেভেলপমেন্টের উপর বাংলায় টেকনিক্যাল আর্টিকেল।",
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
    <main
      className="min-h-screen pt-24 pb-20"
      style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
    >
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
              বাংলা ইঞ্জিনিয়ারিং ব্লগ
            </span>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <FiGlobe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Read in English</span>
            </Link>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
            প্রযুক্তি ও ইঞ্জিনিয়ারিং <span className="gradient-text">নোটস</span>
          </h1>
          <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            MERN স্ট্যাক, Next.js, AI এজেন্টস, পাইথন মেশিন লার্নিং ও স্কেলেবল ওয়েব আর্কিটেকচার — বাস্তব প্রজেক্টের অভিজ্ঞতা বাংলায়।
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <LiveBlogList initialPosts={posts} categories={categories} lang="bn" />
      </div>
    </main>
  );
}
