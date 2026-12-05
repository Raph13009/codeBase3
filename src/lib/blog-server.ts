import "server-only";
import { CATEGORIES as SCRIPT_CATEGORIES, loadPosts } from "../../scripts/blog/posts.mjs";
import type { Category, Post } from "@/content/blog-seo";

/** Server-only: reads content/blog/*.md. Drafts only outside production builds. */
export function getBlogPosts(opts?: { includeDrafts?: boolean }): Post[] {
  const includeDrafts = opts?.includeDrafts ?? process.env.NODE_ENV !== "production";
  return loadPosts({ includeDrafts }) as Post[];
}

export function getPublishedPosts(): Post[] {
  return loadPosts({ includeDrafts: false }) as Post[];
}

export function getPostBySlug(slug: string, opts?: { includeDrafts?: boolean }): Post | undefined {
  return getBlogPosts(opts).find((p) => p.slug === slug);
}

/** Sanity check that script categories still match the TS list used by the UI. */
export const SCRIPT_CATEGORY_IDS = (SCRIPT_CATEGORIES as Category[]).map((c) => c.id);
