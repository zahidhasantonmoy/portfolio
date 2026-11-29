import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  getPostBySlug,
  getAdjacentPosts,
  getRelatedPosts,
  extractFaqsFromMarkdown,
  generateFaqSchema,
} from "@/lib/blog";
import ArticleContent from "@/components/blog/ArticleContent";
import ArticleCTA from "@/components/blog/ArticleCTA";
import { FaRegClock, FaRegCalendarAlt, FaGithub, FaMedium, FaDev, FaCoffee } from "react-icons/fa";
import { FiArrowLeft, FiGlobe } from "react-icons/fi";
import ReadingProgressBar from "@/components/blog/ReadingProgressBar";
import PostNavigation from "@/components/blog/PostNavigation";
import BlogInteractions from "@/components/blog/BlogInteractions";
import ArticleAudioPlayer from "@/components/blog/ArticleAudioPlayer";
import TableOfContents from "@/components/blog/TableOfContents";
import ArticleFloatingBar from "@/components/blog/ArticleFloatingBar";
import AuthorMiniCard from "@/components/blog/AuthorMiniCard";
import SidebarRelatedPosts from "@/components/blog/SidebarRelatedPosts";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { BlogReaderProvider } from "@/components/blog/BlogReaderContext";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.title_bn) return { title: "পোস্ট পাওয়া যায়নি" };

  const base = "https://zahidhasantonmoy.vercel.app";
  const title = post.seo_title_bn || post.title_bn;
  const description = post.meta_desc_bn || post.excerpt_bn || "";

  return {
    title: `${title} | জাহিদ হাসান তন্ময়`,
    description,
    openGraph: {
      title,
      description,
      url: `${base}/bn/blog/${slug}`,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      authors: ["Zahid Hasan Tonmoy"],
      images: post.cover_image_url
        ? [{ url: post.cover_image_url, width: 1200, height: 630, alt: title }]
        : [{ url: `${base}/bn/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.cover_image_url ? [post.cover_image_url] : [`${base}/bn/blog/${slug}/opengraph-image`],
    },
    alternates: {
      canonical: `${base}/bn/blog/${slug}`,
      languages: {
        bn: `${base}/bn/blog/${slug}`,
        en: `${base}/blog/${slug}`,
        "x-default": `${base}/blog/${slug}`,
      },
    },
  };
}

export default async function BnBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.title_bn) notFound();

  const [related, adjacent] = await Promise.all([
    getRelatedPosts(post.id, post.category_id ?? null),
    getAdjacentPosts(post.id, post.published_at),
  ]);

  const publishDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("bn-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const wordCount = post.content_bn ? post.content_bn.trim().split(/\s+/).length : 0;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "হোম", item: "https://zahidhasantonmoy.vercel.app" },
      { "@type": "ListItem", position: 2, name: "বাংলা ব্লগ", item: "https://zahidhasantonmoy.vercel.app/bn/blog" },
      { "@type": "ListItem", position: 3, name: post.title_bn, item: `https://zahidhasantonmoy.vercel.app/bn/blog/${slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://zahidhasantonmoy.vercel.app/bn/blog/${slug}#article`,
    headline: post.title_bn,
    name: post.title_bn,
    description: post.meta_desc_bn || post.excerpt_bn || "",
    image: post.cover_image_url
      ? { "@type": "ImageObject", url: post.cover_image_url, width: 1280, height: 720, caption: post.title_bn }
      : { "@type": "ImageObject", url: `https://zahidhasantonmoy.vercel.app/bn/blog/${slug}/opengraph-image`, width: 1200, height: 630, caption: post.title_bn },
    datePublished: post.published_at || new Date().toISOString(),
    dateModified: post.updated_at || post.published_at || new Date().toISOString(),
    wordCount,
    timeRequired: `PT${post.read_time_min || Math.max(1, Math.ceil(wordCount / 200))}M`,
    inLanguage: "bn",
    author: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: "Zahid Hasan Tonmoy",
      url: "https://zahidhasantonmoy.vercel.app",
    },
    publisher: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: "Zahid Hasan Tonmoy",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://zahidhasantonmoy.vercel.app/bn/blog/${slug}`,
    },
  };

  const faqs = extractFaqsFromMarkdown(post.content_bn ?? "");
  const faqSchema = generateFaqSchema(faqs);

  return (
    <>
      <ReadingProgressBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <main
        className="min-h-screen pt-24 pb-16"
        style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
      >
        <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              href="/bn/blog"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>সব আর্টিকেল</span>
            </Link>

            <Link
              href={`/blog/${slug}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <FiGlobe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Read in English</span>
            </Link>
          </div>

          {post.categories && (
            <Link
              href={`/bn/blog?category=${post.categories.slug}`}
              className="inline-block text-xs px-3 py-1 rounded-full text-white font-semibold mb-4"
              style={{ backgroundColor: post.categories.color || "var(--accent-primary)" }}
            >
              {post.categories.name_bn || post.categories.name_en}
            </Link>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-5">
            {post.title_bn}
          </h1>

          {post.excerpt_bn && (
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              {post.excerpt_bn}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[var(--border)] text-xs sm:text-sm text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" }}
                >
                  Z
                </span>
                <span className="font-semibold text-[var(--text-primary)]">জাহিদ হাসান তন্ময়</span>
              </div>
              {publishDate && (
                <span className="inline-flex items-center gap-1.5">
                  <FaRegCalendarAlt className="opacity-75" aria-hidden="true" />
                  {publishDate}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <FaRegClock className="opacity-75" aria-hidden="true" />
                {post.read_time_min} মিনিট পড়া
              </span>
            </div>
            <BlogInteractions slug={slug} />
          </div>

          {post.cover_image_url && (
            <div className="mt-7 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-surface)] shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover_image_url}
                alt={post.title_bn}
                width={1280}
                height={720}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full max-h-[480px] object-cover"
              />
            </div>
          )}
        </header>

        <BlogReaderProvider>
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6 xl:gap-10 justify-center items-start">
            <ArticleFloatingBar slug={slug} title={post.title_bn} lang="bn" />

            <article className="flex-1 max-w-3xl min-w-0 w-full surface-card rounded-3xl p-6 sm:p-8 md:p-11">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
                <Link href="/" className="hover:text-[var(--accent-primary)] transition-colors">হোম</Link>
                <span>/</span>
                <Link href="/bn/blog" className="hover:text-[var(--accent-primary)] transition-colors">বাংলা ব্লগ</Link>
                <span>/</span>
                <span className="text-[var(--text-secondary)] truncate max-w-[240px]">{post.title_bn}</span>
              </nav>

              <div className="lg:hidden mb-7">
                <TableOfContents content={post.content_bn ?? ""} lang="bn" />
              </div>

              <ArticleAudioPlayer
                title={post.title_bn}
                content={post.content_bn ?? ""}
                excerpt={post.excerpt_bn ?? ""}
                readTimeMin={post.read_time_min}
                lang="bn"
              />

              <div className="w-full my-6">
                <ArticleContent content={post.content_bn ?? ""} />
              </div>

              <ArticleCTA lang="bn" />

              <div className="mt-10 p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-base)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-[var(--text-primary)] text-sm">আর্টিকেলটি কি উপকারী ছিল?</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    ভালো লাগলে ক্ল্যাপ দিন ও বন্ধুদের সাথে শেয়ার করুন।
                  </p>
                </div>
                <BlogInteractions slug={slug} />
              </div>

              <PostNavigation prev={adjacent.prev} next={adjacent.next} lang="bn" />

              <div className="mt-10 p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-base)] flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" }}
                >
                  Z
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-lg font-bold text-[var(--text-primary)]">জাহিদ হাসান তন্ময়</p>
                  <p className="text-xs font-semibold text-[var(--accent-primary)] uppercase tracking-wider mt-0.5 mb-2.5">
                    MERN ফুল স্ট্যাক ও AI এজেন্ট ডেভেলপার
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    ঢাকা, বাংলাদেশ থেকে আধুনিক ওয়েব ডেভেলপমেন্ট, React, Next.js, PostgreSQL এবং AI এজেন্ট নিয়ে লিখছি।
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <Link href="/" className="btn-ghost px-3.5 py-1.5 text-xs rounded-lg">
                      পোর্টফোলিও দেখুন &rarr;
                    </Link>
                    {[
                      { href: "https://github.com/zahidhasantonmoy", label: "GitHub", icon: FaGithub },
                      { href: "https://medium.com/@zahidhasantonmoy", label: "Medium", icon: FaMedium },
                      { href: "https://dev.to/zahidhasantonmoy", label: "DEV.to", icon: FaDev },
                      { href: "https://buymeacoffee.com/zahidhasantonmoy", label: "Buy Me a Coffee", icon: FaCoffee },
                    ].map(({ href, label, icon: Icon }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                      >
                        <Icon size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <aside className="hidden lg:block w-72 xl:w-80 flex-shrink-0 sticky top-24 self-start space-y-5">
              <TableOfContents content={post.content_bn ?? ""} lang="bn" />
              <AuthorMiniCard lang="bn" />
              {related.length > 0 && <SidebarRelatedPosts posts={related} lang="bn" />}
            </aside>
          </div>
        </BlogReaderProvider>

        {related.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
            <RelatedPosts posts={related} />
          </section>
        )}
      </main>
    </>
  );
}
