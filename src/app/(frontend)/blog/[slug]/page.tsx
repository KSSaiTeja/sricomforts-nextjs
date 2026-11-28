import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogContent, getBlogPostBySlug } from "@/cms/content/blog";
import { BlogArticlePage } from "@/components/blog/BlogArticlePage";

export const revalidate = 300;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { posts } = await getBlogContent();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const found = await getBlogPostBySlug(slug);
  if (!found) return { title: "Article | Sri\u00A0Comforts" };

  const { post } = found;
  return {
    title: `${post.title} | Sri\u00A0Comforts`,
    description: post.seoDescription || post.excerpt || post.title,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const found = await getBlogPostBySlug(slug);
  if (!found) notFound();

  return <BlogArticlePage post={found.post} categoryLabel={found.categoryLabel} />;
}
