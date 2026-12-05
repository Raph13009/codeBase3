import { PAGES } from "@/content/pages";
import { absoluteUrl, SITE } from "@/content/site";
import { seoSitemap } from "@/lib/seo-playbook";

/**
 * /sitemap-pages.xml: the commercial pages of src/content and the pages written with the SEO playbook
 * (seo/pages/*.md), rebuilt at each deploy. The other pages of the site stay in public/sitemap.xml; robots.txt
 * declares both.
 */
export const dynamic = "force-static";

export function GET() {
  const own = PAGES.map((p) => ({ url: absoluteUrl(p.path), lastmod: p.updated }));
  const taken = new Set(own.map((e) => e.url.replace(/\/+$/, "")));
  const playbook = seoSitemap()
    .filter((e) => !taken.has(e.url.replace(/\/+$/, "")))
    .map((e) => ({ url: e.url, lastmod: SITE.updated }));
  const urls = [...own, ...playbook]
    .map((e) => `  <url><loc>${e.url}</loc><lastmod>${e.lastmod}</lastmod></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
