import { CATEGORIES } from "./blog-categories";
import type { Category, Post } from "./blog-seo";

/** Client-safe helpers. Posts themselves are loaded on the server (see lib/blog-server.ts). */

export const ALL_CATEGORIES = CATEGORIES;

export const findCategory = (id: string): Category | undefined => CATEGORIES.find((c) => c.id === id);

export const findPost = (posts: Post[], slug: string) => posts.find((p) => p.slug === slug);

/** Same category first, then shared keywords, then recency. */
export function relatedPosts(posts: Post[], post: Post, limit = 3): Post[] {
  const keys = new Set(post.keywords.map((k) => k.toLowerCase()));
  const score = (p: Post) =>
    (post.related.includes(p.slug) ? 100 : 0) +
    (p.category === post.category ? 10 : 0) +
    p.keywords.filter((k) => keys.has(k.toLowerCase())).length;
  return posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date))
    .slice(0, limit);
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
