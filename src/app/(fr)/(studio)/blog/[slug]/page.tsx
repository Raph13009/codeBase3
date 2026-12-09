import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPost from "@/views/BlogPost";
import { postPath, schemaDate } from "@/content/blog-seo";
import { getBlogPosts, getPostBySlug, getPublishedPosts } from "@/lib/blog-server";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const draft = post.status === "draft";
  return {
    title: `${post.title} | BoostAI Consulting`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: postPath(post.slug) },
    robots: draft ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: schemaDate(post.date),
      modifiedTime: schemaDate(post.updated || post.date),
      images: post.image ? [{ url: post.image.src }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const allPosts = getBlogPosts().filter((p) => p.status === "published" || p.slug === post.slug);
  return <BlogPost post={post} allPosts={allPosts} />;
}
