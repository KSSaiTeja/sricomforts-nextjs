import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogContent } from "@/cms/content/blog";
import { BlogPage } from "@/components/blog/BlogPage";

export const revalidate = 300;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { categories } = await getBlogContent();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { categories } = await getBlogContent();
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: "Blog | Sri\u00A0Comforts" };

  return {
    title: `${category.label} | Sri\u00A0Comforts Blog`,
    description: `${category.label} articles from Sri\u00A0Comforts — HVAC insights for South India.`,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const { posts, categories } = await getBlogContent();
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <BlogPage
      posts={posts}
      categories={categories}
      initialCategory={category.slug}
      title={category.label}
    />
  );
}
