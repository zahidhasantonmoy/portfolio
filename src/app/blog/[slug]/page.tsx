import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaRegCalendarAlt, FaRegClock, FaGithub, FaMedium, FaDev, FaCoffee } from "react-icons/fa";
import { FiArrowLeft, FiGlobe } from "react-icons/fi";
import Link from "next/link";
import {
  getPostBySlug,
  getRelatedPosts,
  getAllPostSlugs,
  getAdjacentPosts,
  extractFaqsFromMarkdown,
  generateFaqSchema,
} from "@/lib/blog";
import ArticleContent from "@/components/blog/ArticleContent";
import ArticleCTA from "@/components/blog/ArticleCTA";
import RelatedPosts from "@/components/blog/RelatedPosts";
import BlogInteractions from "@/components/blog/BlogInteractions";
import TableOfContents from "@/components/blog/TableOfContents";
import ReadingProgressBar from "@/components/blog/ReadingProgressBar";
import PostNavigation from "@/components/blog/PostNavigation";
import ArticleAudioPlayer from "@/components/blog/ArticleAudioPlayer";
import ArticleFloatingBar from "@/components/blog/ArticleFloatingBar";
import AuthorMiniCard from "@/components/blog/AuthorMiniCard";
import SidebarRelatedPosts from "@/components/blog/SidebarRelatedPosts";
import { BlogReaderProvider } from "@/components/blog/BlogReaderContext";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  const base = "https://zahidhasantonmoy.vercel.app";
  const title = post.seo_title_en || post.title_en;
  const description = post.meta_desc_en || post.excerpt_en || "";

  return {
    title: `${title} | Zahid Hasan Tonmoy`,
    description,
    openGraph: {
      title,
      description,
      url: `${base}/blog/${slug}`,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      authors: ["Zahid Hasan Tonmoy"],
      images: post.cover_image_url
        ? [{ url: post.cover_image_url, width: 1200, height: 630, alt: title }]
        : [{ url: `${base}/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.cover_image_url ? [post.cover_image_url] : [`${base}/blog/${slug}/opengraph-image`],
    },
    alternates: {
      canonical: `${base}/blog/${slug}`,
      languages: {
        en: `${base}/blog/${slug}`,
        ...(post.title_bn ? { bn: `${base}/bn/blog/${slug}` } : {}),
        "x-default": `${base}/blog/${slug}`,
      },
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [related, adjacent] = await Promise.all([
    getRelatedPosts(post.id, post.category_id ?? null),
    getAdjacentPosts(post.id, post.published_at),
  ]);

  const publishDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const wordCount = post.content_en ? post.content_en.trim().split(/\s+/).length : 0;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://zahidhasantonmoy.vercel.app" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://zahidhasantonmoy.vercel.app/blog" },
      { "@type": "ListItem", position: 3, name: post.title_en, item: `https://zahidhasantonmoy.vercel.app/blog/${slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://zahidhasantonmoy.vercel.app/blog/${slug}#article`,
    headline: post.title_en,
    name: post.title_en,
    description: post.meta_desc_en || post.excerpt_en || "",
    image: post.cover_image_url
      ? {
          "@type": "ImageObject",
          url: post.cover_image_url,
          width: 1280,
          height: 720,
          caption: post.title_en,
          representativeOfPage: true,
        }
      : {
          "@type": "ImageObject",
          url: `https://zahidhasantonmoy.vercel.app/blog/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          caption: post.title_en,
        },
    datePublished: post.published_at || new Date().toISOString(),
    dateModified: post.updated_at || post.published_at || new Date().toISOString(),
    wordCount,
    timeRequired: `PT${post.read_time_min || Math.max(1, Math.ceil(wordCount / 200))}M`,
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: "Zahid Hasan Tonmoy",
      url: "https://zahidhasantonmoy.vercel.app",
      jobTitle: "MERN Full Stack Developer & AI Agent Developer",
      sameAs: [
        "https://github.com/zahidhasantonmoy",
        "https://www.linkedin.com/in/zahidhasantonmoy/",
        "https://dev.to/zahidhasantonmoy",
        "https://medium.com/@zahidhasantonmoy",
      ],
    },
    publisher: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: "Zahid Hasan Tonmoy",
      logo: {
        "@type": "ImageObject",
        url: "https://zahidhasantonmoy.vercel.app/images/profile.jpg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://zahidhasantonmoy.vercel.app/blog/${slug}`,
    },
    keywords: post.categories?.name_en
      ? [post.categories.name_en, "MERN", "Web Development", "AI", "Zahid Hasan Tonmoy"]
      : ["Web Development", "Zahid Hasan Tonmoy"],
  };

  const faqs = extractFaqsFromMarkdown(post.content_en ?? "");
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
        {/* Clean Editorial Header */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Articles</span>
            </Link>

            <div className="flex items-center gap-2">
              {post.title_bn && (
                <Link
                  href={`/bn/blog/${slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                >
                  <FiGlobe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>বাংলায় পড়ুন</span>
                </Link>
              )}
            </div>
          </div>

          {post.categories && (
            <Link
              href={`/blog?category=${post.categories.slug}`}
              className="inline-block text-xs px-3 py-1 rounded-full text-white font-semibold mb-4"
              style={{ backgroundColor: post.categories.color || "var(--accent-primary)" }}
            >
              {post.categories.name_en}
            </Link>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15] mb-5">
            {post.title_en}
          </h1>

          {post.excerpt_en && (
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              {post.excerpt_en}
            </p>
          )}

          {/* Meta Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[var(--border)] text-xs sm:text-sm text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" }}
                >
                  Z
                </span>
                <span className="font-semibold text-[var(--text-primary)]">Zahid Hasan Tonmoy</span>
              </div>
              {publishDate && (
                <span className="inline-flex items-center gap-1.5">
                  <FaRegCalendarAlt className="opacity-75" aria-hidden="true" />
                  {publishDate}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <FaRegClock className="opacity-75" aria-hidden="true" />
                {post.read_time_min} min read
              </span>
            </div>
            <BlogInteractions slug={slug} />
          </div>

          {/* Cover Image */}
          {post.cover_image_url && (
            <div className="mt-7 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-surface)] shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover_image_url}
                alt={post.title_en}
                title={post.title_en}
                width={1280}
                height={720}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                itemProp="image"
                className="w-full max-h-[480px] object-cover"
              />
            </div>
          )}
        </header>

        {/* 3-Column Reading Experience */}
        <BlogReaderProvider>
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6 xl:gap-10 justify-center items-start">
            <ArticleFloatingBar slug={slug} title={post.title_en} lang="en" />

            <article className="flex-1 max-w-3xl min-w-0 w-full surface-card rounded-3xl p-6 sm:p-8 md:p-11">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
                <Link href="/" className="hover:text-[var(--accent-primary)] transition-colors">Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-[var(--accent-primary)] transition-colors">Blog</Link>
                <span>/</span>
                <span className="text-[var(--text-secondary)] truncate max-w-[240px]">{post.title_en}</span>
              </nav>

              {/* Mobile TOC */}
              <div className="lg:hidden mb-7">
                <TableOfContents content={post.content_en ?? ""} lang="en" />
              </div>

              {/* Audio Player */}
              <ArticleAudioPlayer
                title={post.title_en}
                content={post.content_en ?? ""}
                excerpt={post.excerpt_en ?? ""}
                readTimeMin={post.read_time_min}
                lang="en"
              />

              {/* Markdown Body */}
              <div className="w-full my-6">
                <ArticleContent content={post.content_en ?? ""} />
              </div>

              <ArticleCTA lang="en" />

              {/* Bottom Feedback Bar */}
              <div className="mt-10 p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-base)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-[var(--text-primary)] text-sm">Found this article helpful?</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Give some claps to support more in-depth engineering logs.
                  </p>
                </div>
                <BlogInteractions slug={slug} />
              </div>

              {/* Tags */}
              {post.post_tags && post.post_tags.length > 0 && (
                <div className="mt-10 pt-7 border-t border-[var(--border)]">
                  <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                    Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {post.post_tags.map(({ tags: tag }) => (
                      <Link
                        key={tag.id}
                        href={`/blog?search=${encodeURIComponent(tag.name_en)}`}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-medium border border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                      >
                        #{tag.name_en}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <PostNavigation prev={adjacent.prev} next={adjacent.next} lang="en" />

              {/* Author Card */}
              <div className="mt-10 p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-base)] flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))" }}
                >
                  Z
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-lg font-bold text-[var(--text-primary)]">Zahid Hasan Tonmoy</p>
                  <p className="text-xs font-semibold text-[var(--accent-primary)] uppercase tracking-wider mt-0.5 mb-2.5">
                    MERN Full Stack &amp; AI Agent Developer
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    Based in Dhaka, Bangladesh — writing practical engineering notes on MERN Stack, Next.js, PostgreSQL, and AI agents.
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <Link href="/" className="btn-ghost px-3.5 py-1.5 text-xs rounded-lg">
                      View Portfolio &rarr;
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

            {/* Right Sticky Sidebar */}
            <aside className="hidden lg:block w-72 xl:w-80 flex-shrink-0 sticky top-24 self-start space-y-5">
              <TableOfContents content={post.content_en ?? ""} lang="en" />
              <AuthorMiniCard lang="en" />
              {related.length > 0 && <SidebarRelatedPosts posts={related} lang="en" />}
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
