import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServicePageContent } from "@/cms/content/services";
import { ServicesPage } from "@/components/services/ServicesPage";
import { serviceSlugs } from "@/data/services";

export const revalidate = 300;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getServicePageContent(slug);
  if (!page) return {};

  return {
    title: page.meta.title,
    description: page.meta.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = await getServicePageContent(slug);

  if (!page) {
    notFound();
  }

  return <ServicesPage data={page} />;
}
