import { BLOG_PATH, postPath } from "@/content/blog-seo";
import { getPages } from "@/content/get-page";
import { absoluteUrl, SITE } from "@/content/site";
import { localePath } from "@/i18n/path";
import { getPublishedPosts } from "@/lib/blog-server";
import { seoSitemap } from "@/lib/seo-playbook";

/**
 * /sitemap-pages.xml: commercial pages (FR + EN), SEO playbook pages and published blog posts.
 * Rebuilt at each deploy. public/sitemap.xml covers the rest; robots.txt declares both.
 */
export const dynamic = "force-static";

export function GET() {
  const pages = getPages("fr");
  const own = pages.flatMap((p) => [
    { url: absoluteUrl(localePath(p.path, "fr")), lastmod: p.updated },
    { url: absoluteUrl(localePath(p.path, "en")), lastmod: p.updated },
  ]);
  const studio = [
    "/",
    "/about",
    "/contact",
    "/realisations",
    "/agentic-commerce",
  ].flatMap((path) => [
    { url: absoluteUrl(localePath(path, "fr")), lastmod: SITE.updated },
    { url: absoluteUrl(localePath(path, "en")), lastmod: SITE.updated },
  ]);
  const taken = new Set([...own, ...studio].map((e) => e.url.replace(/\/+$/, "")));
  const playbook = seoSitemap()
    .filter((e) => !taken.has(e.url.replace(/\/+$/, "")))
    .map((e) => ({ url: e.url, lastmod: SITE.updated }));
  const posts = getPublishedPosts();
  const blog = [
    { url: absoluteUrl(localePath(BLOG_PATH, "fr")), lastmod: posts[0]?.updated || posts[0]?.date || SITE.updated },
    { url: absoluteUrl(localePath(BLOG_PATH, "en")), lastmod: posts[0]?.updated || posts[0]?.date || SITE.updated },
    ...posts.flatMap((p) => [
      { url: absoluteUrl(localePath(postPath(p.slug), "fr")), lastmod: p.updated || p.date },
      { url: absoluteUrl(localePath(postPath(p.slug), "en")), lastmod: p.updated || p.date },
    ]),
  ];
  const urls = [...own, ...studio, ...playbook, ...blog]
    .map((e) => `  <url><loc>${e.url}</loc><lastmod>${e.lastmod}</lastmod></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
