import { getAllPublishedPostsForSitemap } from "@/lib/blog";
import { sql } from "@/lib/db";

export const revalidate = 3600;

function escapeXml(str: string): string {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(base: string, rawUrl: string): string {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const cleanPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${base}${encodeURI(cleanPath)}`;
}

export async function GET() {
  const base = "https://zahidhasantonmoy.vercel.app";

  try {
    const [posts, projects] = await Promise.all([
      getAllPublishedPostsForSitemap().catch(() => []),
      sql`
        SELECT title, image_url, description
        FROM projects
        WHERE image_url IS NOT NULL AND image_url != ''
        ORDER BY display_order ASC, created_at DESC
      `.catch(() => []),
    ]);

    const homepageImages: string[] = [
      `    <image:image>
      <image:loc>${base}/images/profile.jpg</image:loc>
      <image:title>Zahid Hasan Tonmoy - Full Stack Developer &amp; AI Engineer</image:title>
      <image:caption>Zahid Hasan Tonmoy - Full Stack Developer profile photo</image:caption>
    </image:image>`,
    ];

    // Attach project images to canonical homepage URL (no invalid #projects fragment)
    if (Array.isArray(projects) && projects.length > 0) {
      for (const prj of projects) {
        const absImg = toAbsoluteUrl(base, prj.image_url);
        if (!absImg) continue;
        homepageImages.push(`    <image:image>
      <image:loc>${escapeXml(absImg)}</image:loc>
      <image:title>${escapeXml(prj.title || "Project")}</image:title>
      <image:caption>${escapeXml(prj.description || "Portfolio Project by Zahid Hasan Tonmoy")}</image:caption>
    </image:image>`);
      }
    }

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${base}</loc>
${homepageImages.join("\n")}
  </url>
`;

    if (Array.isArray(posts) && posts.length > 0) {
      for (const post of posts as any[]) {
        if (post.post_type !== "blog" || !post.cover_image_url) continue;

        const cleanImgUrl = escapeXml(toAbsoluteUrl(base, post.cover_image_url));
        const cleanTitleEn = escapeXml(post.title_en || "Blog Post Cover");
        const cleanExcerptEn = escapeXml(post.excerpt_en || post.title_en || "");

        xml += `  <url>
    <loc>${base}/blog/${escapeXml(post.slug)}</loc>
    <image:image>
      <image:loc>${cleanImgUrl}</image:loc>
      <image:title>${cleanTitleEn}</image:title>
      <image:caption>${cleanExcerptEn}</image:caption>
    </image:image>
  </url>
`;

        if (post.title_bn && String(post.title_bn).trim().length > 0) {
          const cleanTitleBn = escapeXml(post.title_bn);
          const cleanExcerptBn = escapeXml(post.excerpt_bn || post.title_bn || "");
          xml += `  <url>
    <loc>${base}/bn/blog/${escapeXml(post.slug)}</loc>
    <image:image>
      <image:loc>${cleanImgUrl}</image:loc>
      <image:title>${cleanTitleBn}</image:title>
      <image:caption>${cleanExcerptBn}</image:caption>
    </image:image>
  </url>
`;
        }
      }
    }

    xml += `</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[sitemap-images] Error generating image sitemap:", error);
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`,
      {
        status: 200,
        headers: { "Content-Type": "application/xml; charset=utf-8" },
      }
    );
  }
}
