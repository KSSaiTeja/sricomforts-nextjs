import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSolutionPageContent } from "@/cms/content/solutions";
import { SolutionsPage } from "@/components/solutions/SolutionsPage";
import { solutionSlugs } from "@/data/solutions";

export const revalidate = 300;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getSolutionPageContent(slug);
  if (!page) return {};

  return {
    title: page.meta.title,
    description: page.meta.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = await getSolutionPageContent(slug);

  if (!page) {
    notFound();
  }

  return <SolutionsPage data={page} />;
}
