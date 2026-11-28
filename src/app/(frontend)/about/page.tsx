import type { Metadata } from "next";
import { getPageMetadata } from "@/cms/content/seo";
import { getAboutContent } from "@/cms/content/about";
import { getSharedContent } from "@/cms/content/shared";
import { AboutPage } from "@/components/about/AboutPage";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("about");
}

export const revalidate = 300;

export default async function Page() {
  const [content, shared] = await Promise.all([getAboutContent(), getSharedContent()]);
  return <AboutPage content={content} shared={shared} />;
}
