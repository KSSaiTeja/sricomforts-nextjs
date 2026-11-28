import type { Metadata } from "next";
import { getContactContent } from "@/cms/content/contact";
import { ContactPage } from "@/components/contact/ContactPage";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Contact | Sri\u00A0Comforts",
  description:
    "Reach Sri\u00A0Comforts for HVAC consultations, site assessments, AMC plans, and service support across South India.",
};

export default async function Page() {
  const content = await getContactContent();
  return <ContactPage content={content} />;
}
