import { faqSchema, organizationSchema } from "./schema";
import { absoluteUrl, SITE } from "./site";
import type { Faq } from "./types";

/**
 * Shape and schema.org builders of a blog post. Free of the "@/" alias and of
 * React: the build-time prerender imports it too. The posts themselves come
 * from content/blog (see scripts/blog/posts.mjs).
 */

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

export type Post = {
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
  faq: Faq[];
  related: string[];
  words: number;
  readingMinutes: number;
  html: string;
  toc: { id: string; text: string; depth: number }[];
};

export type Category = {
  id: string;
  label: string;
  intent: "diagnostic" | "devis" | "projet" | "agents";
  service: { label: string; href: string };
};

export const BLOG_PATH = "/blog";
export const BLOG_TITLE = "Blog IA, logiciel et automatisation | BoostAI Consulting";
export const BLOG_DESCRIPTION =
  "Analyses de terrain sur l'IA locale et souveraine, les serveurs IA, le développement logiciel et l'automatisation, par l'équipe de BoostAI Consulting.";

export const postPath = (slug: string) => `${BLOG_PATH}/${slug}`;

export const postImageUrl = (post: Post) => (post.image ? absoluteUrl(post.image.src) : SITE.ogImage);

/** Schema.org rejects a date with no time or timezone. Paris is UTC+1 in December. */
export const schemaDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00+01:00` : value;

/** Article, breadcrumb and FAQ structured data of one post. */
export function postSchemas(post: Post, category?: Category): object[] {
  const url = absoluteUrl(postPath(post.slug));
  const out: object[] = [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: post.title,
      description: post.description,
      inLanguage: "fr-FR",
      datePublished: schemaDate(post.date),
      dateModified: schemaDate(post.updated || post.date),
      wordCount: post.words,
      articleSection: category?.label,
      keywords: post.keywords.join(", "),
      image: postImageUrl(post),
      author: { "@type": "Person", name: post.author, worksFor: { "@id": `${SITE.url}/#organization` } },
      publisher: { "@id": `${SITE.url}/#organization` },
      citation: post.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Accueil", item: absoluteUrl("/") },
        { name: "Blog", item: absoluteUrl(BLOG_PATH) },
        { name: post.title, item: url },
      ].map((b, i) => ({ "@type": "ListItem", position: i + 1, ...b })),
    },
  ];
  if (post.faq.length) out.push(faqSchema(post.faq));
  return out;
}

/** CollectionPage of the /blog index. */
export function blogIndexSchemas(posts: Post[]): object[] {
  const url = absoluteUrl(BLOG_PATH);
  return [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${url}#blog`,
      url,
      name: "Blog BoostAI Consulting",
      description: BLOG_DESCRIPTION,
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE.url}/#organization` },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: absoluteUrl(postPath(p.slug)),
        datePublished: schemaDate(p.date),
      })),
    },
  ];
}
