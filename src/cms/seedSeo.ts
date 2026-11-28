import { staticSeo } from "./content/seo";
import { getPayloadClient } from "./getPayloadClient";
import { revalidateSeo } from "./revalidate";
import { type SeedOptions } from "./seedContent";

/** Page titles and search descriptions for Home, About, Blog, Careers and Contact. */
export async function seedSeo({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  const doc = (await payload.findGlobal({ slug: "page-seo", depth: 0 })) as unknown as Record<
    string,
    { title?: string } | undefined
  >;
  const empty = !doc?.home?.title;
  if (!force && !empty) return { page: false };

  await payload.updateGlobal({
    slug: "page-seo",
    data: { ...staticSeo },
    overrideAccess: true,
  });
  await revalidateSeo();
  return { page: true };
}
