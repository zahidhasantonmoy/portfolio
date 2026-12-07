import { getAllPublishedPostsForSitemap, getJournalEntries } from "@/lib/blog";
import { getAllCaseStudies } from "@/lib/case-studies";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://zahidhasantonmoy.vercel.app";

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/bn/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/bn/work`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/links`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/bn/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/journal`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${base}/newsletter`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  let caseStudyPages: MetadataRoute.Sitemap = [];
  try {
    const caseStudies = await getAllCaseStudies({ status: "published" });
    caseStudyPages = caseStudies.flatMap((cs) => {
      const lastMod = new Date(cs.updated_date || cs.published_date || new Date());
      return [
        {
          url: `${base}/work/${cs.slug}`,
          lastModified: lastMod,
          changeFrequency: "monthly" as const,
          priority: 0.8,
        },
        {
          url: `${base}/bn/work/${cs.slug}`,
          lastModified: lastMod,
          changeFrequency: "monthly" as const,
          priority: 0.8,
        },
      ];
    });
  } catch {
    caseStudyPages = [];
  }

  let journalPages: MetadataRoute.Sitemap = [];
  try {
    const journals = await getJournalEntries(100);
    journalPages = journals.map((entry) => ({
      url: `${base}/journal/${entry.log_date}`,
      lastModified: new Date(entry.created_at || entry.log_date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    journalPages = [];
  }

  try {
    const posts = await getAllPublishedPostsForSitemap();

    const postPages: MetadataRoute.Sitemap = posts
      .filter((post: any) => post.post_type === "blog")
      .flatMap((post: any) => {
        const lastMod = new Date(post.updated_at ?? post.published_at ?? new Date());
        const pages: MetadataRoute.Sitemap = [
          {
            url: `${base}/blog/${post.slug}`,
            lastModified: lastMod,
            changeFrequency: "weekly",
            priority: 0.8,
          },
        ];

        // Emit Bangla URL only when a Bengali translation actually exists
        if (post.title_bn && String(post.title_bn).trim().length > 0) {
          pages.push({
            url: `${base}/bn/blog/${post.slug}`,
            lastModified: lastMod,
            changeFrequency: "weekly",
            priority: 0.7,
          });
        }

        return pages;
      });

    return [...staticPages, ...caseStudyPages, ...journalPages, ...postPages];
  } catch {
    return [...staticPages, ...caseStudyPages, ...journalPages];
  }
}
