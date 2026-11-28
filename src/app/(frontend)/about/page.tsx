import type { Metadata } from "next";
import { getAboutContent } from "@/cms/content/about";
import { getSharedContent } from "@/cms/content/shared";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About | Sri\u00A0Comforts",
  description:
    "Learn about Sri\u00A0Comforts — South India's HVAC leaders since 2001. Design, installation, and 24-hour service across eight cities.",
};

export const revalidate = 300;

export default async function Page() {
  const [content, shared] = await Promise.all([getAboutContent(), getSharedContent()]);
  return <AboutPage content={content} shared={shared} />;
}
