import type { Metadata } from "next";
import { getPageMetadata } from "@/cms/content/seo";
import { getContactContent } from "@/cms/content/contact";
import { ContactPage } from "@/components/contact/ContactPage";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("contact");
}

export default async function Page() {
  const content = await getContactContent();
  return <ContactPage content={content} />;
}
