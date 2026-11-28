import type { Metadata } from "next";
import { getPageMetadata } from "@/cms/content/seo";
import { getCareersContent } from "@/cms/content/careers";
import { CareerPage } from "@/components/career/CareerPage";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("career");
}

export default async function Page() {
  const content = await getCareersContent();
  return <CareerPage content={content} />;
}
