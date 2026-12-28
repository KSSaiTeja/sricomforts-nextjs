import { unstable_cache } from "next/cache";
import type { Metadata } from "next";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import { asDoc, asString } from "./docs";
import { resolveContent } from "./resolve";

export type SeoPageKey = "home" | "about" | "blog" | "career" | "contact";

type Seo = { title: string; description: string };
type SeoMap = Record<SeoPageKey, Seo>;

/** Built-in titles and descriptions (used until the CMS has its own). */
export const staticSeo: SeoMap = {
  home: {
    title: "Sri\u00A0Comforts | HVAC Leaders Since 2001 | South India",
    description:
      "Sri\u00A0Comforts — 25+ years of HVAC design, installation, and service across South India. Proven project experience, award-winning delivery, and a 24-hour service promise.",
  },
  about: {
    title: "About | Sri\u00A0Comforts",
    description:
      "Learn about Sri\u00A0Comforts — South India's HVAC leaders since 2001. Design, installation, and 24-hour service across eight cities.",
  },
  blog: {
    title: "Blog | Sri\u00A0Comforts",
    description:
      "Guides and insights from Sri\u00A0Comforts on HVAC design, maintenance, energy efficiency, and project delivery across South India.",
  },
  career: {
    title: "Careers | Sri\u00A0Comforts",
    description:
      "Join Sri\u00A0Comforts — design, install, and service HVAC across South India. Explore open roles in engineering, service, and sales.",
  },
  contact: {
    title: "Contact | Sri\u00A0Comforts",
    description:
      "Reach Sri\u00A0Comforts for HVAC consultations, site assessments, AMC plans, and service support across South India.",
  },
};

async function fetchSeoFromCms(): Promise<SeoMap | null> {
  const payload = await getPayloadClient();
  const doc = asDoc((await payload.findGlobal({ slug: "page-seo", depth: 0 })) as unknown);

  const keys = Object.keys(staticSeo) as SeoPageKey[];
  const anySet = keys.some((key) => asString(asDoc(doc[key]).title));
  if (!anySet) return null;

  const map = {} as SeoMap;
  for (const key of keys) {
    const group = asDoc(doc[key]);
    map[key] = {
      title: asString(group.title) ?? staticSeo[key].title,
      description: asString(group.description) ?? staticSeo[key].description,
    };
  }
  return map;
}

const loadCachedSeo = unstable_cache(fetchSeoFromCms, ["cms-seo", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.seo],
  revalidate: false,
});

/** Page `metadata` for one of the fixed marketing pages. */
export async function getPageMetadata(key: SeoPageKey): Promise<Metadata> {
  const map = await resolveContent("page-seo", loadCachedSeo, staticSeo);
  return { title: map[key].title, description: map[key].description };
}
