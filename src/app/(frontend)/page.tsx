import type { Metadata } from "next";
import { getPageMetadata } from "@/cms/content/seo";
import { getHomeContent } from "@/cms/content/home";
import { getSharedContent } from "@/cms/content/shared";
import { HomePage } from "@/components/home/HomePage";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("home");
}

export default async function Page() {
  const [content, shared] = await Promise.all([getHomeContent(), getSharedContent()]);
  return <HomePage content={content} shared={shared} />;
}
