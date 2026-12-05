import type { Metadata } from "next";
import Blog from "@/views/Blog";
import { BLOG_DESCRIPTION, BLOG_TITLE } from "@/content/blog-seo";
import { getBlogPosts } from "@/lib/blog-server";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getBlogPosts();
  return <Blog posts={posts} />;
}
