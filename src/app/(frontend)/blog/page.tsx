import type { Metadata } from "next";
import { getBlogContent } from "@/cms/content/blog";
import { BlogPage } from "@/components/blog/BlogPage";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog | Sri\u00A0Comforts",
  description:
    "Guides and insights from Sri\u00A0Comforts on HVAC design, maintenance, energy efficiency, and project delivery across South India.",
};

export default async function Page() {
  const { posts, categories } = await getBlogContent();
  return <BlogPage posts={posts} categories={categories} />;
}
