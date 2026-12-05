import { BLOG_PATH, postPath } from "@/content/blog-seo";
import { PAGES } from "@/content/pages";
import { absoluteUrl, SITE } from "@/content/site";
import { getPublishedPosts } from "@/lib/blog-server";
import { seoSitemap } from "@/lib/seo-playbook";

/**
 * /sitemap-pages.xml: commercial pages, SEO playbook pages and published blog posts.
 * Rebuilt at each deploy. public/sitemap.xml covers the rest; robots.txt declares both.
 */
export const dynamic = "force-static";

export function GET() {
  const own = PAGES.map((p) => ({ url: absoluteUrl(p.path), lastmod: p.updated }));
  const taken = new Set(own.map((e) => e.url.replace(/\/+$/, "")));
  const playbook = seoSitemap()
    .filter((e) => !taken.has(e.url.replace(/\/+$/, "")))
    .map((e) => ({ url: e.url, lastmod: SITE.updated }));
  const posts = getPublishedPosts();
  const blog = [
    { url: absoluteUrl(BLOG_PATH), lastmod: posts[0]?.updated || posts[0]?.date || SITE.updated },
    ...posts.map((p) => ({ url: absoluteUrl(postPath(p.slug)), lastmod: p.updated || p.date })),
  ];
  const urls = [...own, ...playbook, ...blog]
    .map((e) => `  <url><loc>${e.url}</loc><lastmod>${e.lastmod}</lastmod></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
