#!/usr/bin/env node
/**
 * After deploy (or against a running preview): proves a published post is crawlable.
 *   node check-index.mjs <slug> [--base https://www.boostaiconsulting.com]
 * Checks live HTML, canonical, robots, JSON-LD, sitemap-pages.xml and llms.txt.
 */
import { args, config, postsLib } from "./lib.mjs";

const a = args();
const slug = a._[0];
if (!slug) {
  console.error("usage: check-index.mjs <slug> [--base https://…]");
  process.exit(1);
}
const base = String(a.base || config.siteUrl).replace(/\/$/, "");
const url = `${base}/blog/${slug}`;
const posts = postsLib.loadPosts({ includeDrafts: true });
const post = posts.find((p) => p.slug === slug);
if (!post) {
  console.error(`article introuvable : ${slug}`);
  process.exit(1);
}
if (post.status !== "published") {
  console.error(`status=${post.status} : publier avant de vérifier l'indexation`);
  process.exit(1);
}

const get = async (path) => {
  const res = await fetch(`${base}${path}`, { redirect: "follow" });
  return { status: res.status, text: await res.text() };
};

const page = await get(`/blog/${slug}`);
const index = await get("/blog");
const sitemap = await get("/sitemap-pages.xml");
const llms = await get("/llms.txt");

const checks = [
  ["HTTP 200 article", page.status === 200],
  ["canonical", page.text.includes(`rel="canonical"`) && page.text.includes(`/blog/${slug}`)],
  ["pas de noindex", !/noindex/i.test(page.text)],
  ["h1 présent", /<h1[\s>]/i.test(page.text)],
  ["JSON-LD BlogPosting", /BlogPosting/.test(page.text)],
  ["JSON-LD FAQPage", post.faq?.length ? /FAQPage/.test(page.text) : true],
  ["listé sur /blog", index.status === 200 && index.text.includes(`/blog/${slug}`)],
  ["dans sitemap-pages.xml", sitemap.status === 200 && sitemap.text.includes(`/blog/${slug}`)],
  ["dans llms.txt", llms.status === 200 && llms.text.includes(`/blog/${slug}`)],
];

let failed = false;
for (const [label, ok] of checks) {
  console.log(`${ok ? "OK    " : "ÉCHEC "} ${label}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
