export type BlogImage = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
  width?: number;
  height?: number;
};

export type BlogSource = { title: string; url: string; publisher?: string; accessed?: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updated: string;
  status: "draft" | "published";
  author: string;
  keywords: string[];
  primaryKeyword: string;
  featured: boolean;
  image: BlogImage | null;
  sources: BlogSource[];
  faq: { q: string; a: string }[];
  related: string[];
  words: number;
  readingMinutes: number;
  html: string;
  toc: { id: string; text: string; depth: number }[];
  body: string;
};

export type BlogCategory = {
  id: string;
  label: string;
  intent: "diagnostic" | "devis" | "projet" | "agents";
  service: { label: string; href: string };
};

export const ROOT: string;
export const BLOG_DIR: string;
export const SITE_URL: string;
export const CATEGORIES: BlogCategory[];
export const STATUSES: string[];
export function parseFrontMatter(raw: string): { data: Record<string, unknown>; body: string };
export function renderMarkdown(body: string): { html: string; toc: BlogPost["toc"] };
export function parsePost(raw: string, file: string): BlogPost;
export function loadPosts(opts?: { includeDrafts?: boolean; dir?: string }): BlogPost[];
export function dashProblems(text: string): string[];
export function validatePost(
  post: BlogPost,
  opts?: { knownPaths?: Set<string>; others?: BlogPost[] },
): { errors: string[]; warnings: string[] };
export function knownSitePaths(posts?: BlogPost[]): Set<string>;
