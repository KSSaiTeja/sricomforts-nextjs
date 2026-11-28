import type { Metadata } from "next";
import { getCareersContent } from "@/cms/content/careers";
import { CareerPage } from "@/components/career/CareerPage";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Careers | Sri\u00A0Comforts",
  description:
    "Join Sri\u00A0Comforts — design, install, and service HVAC across South India. Explore open roles in engineering, service, and sales.",
};

export default async function Page() {
  const content = await getCareersContent();
  return <CareerPage content={content} />;
}
