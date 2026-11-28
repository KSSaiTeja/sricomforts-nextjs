import { getHomeContent } from "@/cms/content/home";
import { getSharedContent } from "@/cms/content/shared";
import { HomePage } from "@/components/home/HomePage";

export const revalidate = 300;

export default async function Page() {
  const [content, shared] = await Promise.all([getHomeContent(), getSharedContent()]);
  return <HomePage content={content} shared={shared} />;
}
