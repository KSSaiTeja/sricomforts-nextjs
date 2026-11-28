import type { Metadata } from "next";
import { getPageMetadata } from "@/cms/content/seo";
import { getBlogContent } from "@/cms/content/blog";
import { BlogPage } from "@/components/blog/BlogPage";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("blog");
}

export default async function Page() {
  const { posts, categories } = await getBlogContent();
  return <BlogPage posts={posts} categories={categories} />;
}
