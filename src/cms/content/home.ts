import { unstable_cache } from "next/cache";

import {
  logoWallIntro,
  projectShowcase,
  sectionIntros,
  type ProjectShowcaseItem,
  type SectionIntroductionData,
} from "@/data/homepage";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_TAGS } from "../tags";
import { asDoc, asImage, asString, mapList, pick } from "./docs";
import { parseMarkup, toMarkup, type MarkupPart } from "./markup";
import { resolveContent } from "./resolve";

export type HomeContent = {
  bridge: SectionIntroductionData;
  industry: SectionIntroductionData;
  logoWallIntro: string;
  projects: ProjectShowcaseItem[];
};

export function staticHomeContent(): HomeContent {
  return {
    bridge: sectionIntros.bridge as unknown as SectionIntroductionData,
    industry: sectionIntros.industry as unknown as SectionIntroductionData,
    logoWallIntro,
    projects: projectShowcase.items.map((item) => ({
      ...item,
      image: { ...item.image },
    })),
  };
}

/** The static bridge headline as editor-friendly `**bold**` text (used to seed the CMS). */
export function bridgeTitleMarkup(): string {
  return toMarkup(sectionIntros.bridge.title as unknown as MarkupPart[]);
}

async function fetchHomeFromCms(): Promise<HomeContent | null> {
  const payload = await getPayloadClient();
  const fallback = staticHomeContent();

  const doc = asDoc(
    (await payload.findGlobal({ slug: "home-page", depth: 1 })) as unknown,
  );
  if (!asString(doc.bridgeTitle) && !asString(doc.industryTitle)) return null;

  const bridgeMarkup = asString(doc.bridgeTitle);
  const projects = mapList<ProjectShowcaseItem, ProjectShowcaseItem>(
    doc.projects,
    fallback.projects,
    (row, base) => {
      const title = asString(row.title);
      const sector = asString(row.sector);
      if (!title || !sector) return null;
      return {
        sector,
        title,
        location: pick(row.location, base?.location ?? ""),
        href: pick(row.href, base?.href ?? "/"),
        image: asImage(row.image, base?.image ?? { src: "", alt: title }),
      };
    },
  );

  return {
    bridge: {
      ...fallback.bridge,
      title: bridgeMarkup ? parseMarkup(bridgeMarkup) : fallback.bridge.title,
    },
    industry: {
      ...fallback.industry,
      label: asString(doc.industryLabel) ?? fallback.industry.label,
      title: pick(doc.industryTitle, String(fallback.industry.title)),
    },
    logoWallIntro: pick(doc.logoWallIntro, fallback.logoWallIntro),
    projects: projects as ProjectShowcaseItem[],
  };
}

const loadCachedHome = unstable_cache(fetchHomeFromCms, ["cms-home"], {
  tags: [CMS_TAGS.home, CMS_TAGS.media],
  revalidate: false,
});

export async function getHomeContent(): Promise<HomeContent> {
  return resolveContent("home", loadCachedHome, staticHomeContent());
}
