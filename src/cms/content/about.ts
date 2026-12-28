import { unstable_cache } from "next/cache";

import {
  aboutFeaturesGrid,
  aboutHero,
  aboutLeadersIntro,
  aboutStoryValues,
  type AboutFeaturesGridData,
  type AboutHeroData,
  type AboutParagraphPart,
  type AboutSectionIntroData,
  type AboutStoryValuesData,
} from "@/data/about";
import {
  hierarchyTiers,
  type HierarchicalMember,
  type HierarchyTier,
} from "@/data/teamHierarchy";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import {
  asArray,
  asDoc,
  asImage,
  asString,
  mapList,
  pick,
  textRows,
  type Doc,
} from "./docs";
import { parseMarkupLines, toMarkupLines, type MarkupPart } from "./markup";
import { mediaUrl } from "./mediaUrl";
import { resolveContent } from "./resolve";

export type AboutContent = {
  hero: AboutHeroData;
  featuresGrid: AboutFeaturesGridData;
  storyValues: AboutStoryValuesData;
  leadersIntro: AboutSectionIntroData;
  tiers: HierarchyTier[];
};

const MID = "var(--color-neutral-mid)";

export function staticAboutContent(): AboutContent {
  return {
    hero: { ...aboutHero, media: { ...aboutHero.media } },
    featuresGrid: { items: aboutFeaturesGrid.items.map((item) => ({ ...item })) },
    storyValues: {
      ...aboutStoryValues,
      paragraphs: [...aboutStoryValues.paragraphs],
      values: aboutStoryValues.values.map((value) => ({ ...value })),
    },
    leadersIntro: aboutLeadersIntro as unknown as AboutSectionIntroData,
    tiers: hierarchyTiers,
  };
}

/** Plain text lines of the static leaders intro paragraph (used to seed the CMS). */
export function leadersIntroLines(): string[] {
  const paragraph = aboutLeadersIntro.paragraphs[0] ?? [];
  return paragraph.map((run) => run.text);
}

/** The static leaders headline as editor-friendly `**bold**` lines (used to seed the CMS). */
export function leadersTitleMarkup(): string {
  return toMarkupLines(aboutLeadersIntro.title as unknown as MarkupPart[][]);
}

function mapTier(row: Doc): HierarchyTier | null {
  const id = asString(row.division) as HierarchyTier["id"] | undefined;
  if (!id) return null;
  const meta = hierarchyTiers.find((tier) => tier.id === id);
  return {
    id,
    tierNumber: pick(row.tierNumber, meta?.tierNumber ?? ""),
    tierName: pick(row.tierName, meta?.tierName ?? id),
    title: pick(row.title, meta?.title ?? ""),
    tagline: pick(row.tagline, meta?.tagline ?? ""),
    isExecutive: id === "executive",
    members: [],
  };
}

type MemberWithDivision = HierarchicalMember & { division: string };

function mapMember(doc: Doc): MemberWithDivision | null {
  const name = asString(doc.name);
  const photo = mediaUrl(doc.photo);
  const division = asString(doc.division);
  if (!name || !photo || !division) return null;
  return {
    id: String(doc.id),
    name,
    role: pick(doc.role, ""),
    badge: asString(doc.badge),
    isLead: Boolean(doc.isLead),
    image: photo,
    bio: textRows(doc.bio),
    division,
  };
}

function buildTiers(divisionRows: unknown, memberDocs: Doc[]): HierarchyTier[] | null {
  const members = memberDocs
    .map(mapMember)
    .filter((member): member is MemberWithDivision => member !== null);
  if (!members.length) return null;

  const rows = asArray(divisionRows);
  const tiers = rows.length
    ? rows.map(mapTier).filter((tier): tier is HierarchyTier => tier !== null)
    : hierarchyTiers.map((tier) => ({ ...tier, members: [] as HierarchicalMember[] }));

  for (const { division, ...member } of members) {
    tiers.find((tier) => tier.id === division)?.members.push(member);
  }
  const populated = tiers.filter((tier) => tier.members.length > 0);
  return populated.length ? populated : null;
}

async function fetchAboutFromCms(): Promise<AboutContent | null> {
  const payload = await getPayloadClient();
  const fallback = staticAboutContent();

  const [globalDoc, teamDocs] = await Promise.all([
    payload.findGlobal({ slug: "about-page", depth: 1 }) as Promise<unknown>,
    payload.find({
      collection: "team-members",
      sort: "order",
      limit: 200,
      depth: 1,
      pagination: false,
    }),
  ]);
  const doc = asDoc(globalDoc);

  // Nothing seeded yet: keep the existing site content.
  if (!asString(doc.heroTag) && !asString(doc.storyLabel) && !teamDocs.docs.length) {
    return null;
  }

  const poster = asImage(doc.heroPoster, {
    src: fallback.hero.media.poster,
    alt: fallback.hero.media.alt,
  });

  type Feature = AboutFeaturesGridData["items"][number];
  const workItems = mapList<Feature, Feature>(
    doc.workItems,
    fallback.featuresGrid.items,
    (row, base) => {
      const title = asString(row.title);
      const description = asString(row.description);
      if (!title || !description) return null;
      return {
        title,
        description,
        image: asImage(row.image, base?.image ?? { src: "", alt: title }),
      };
    },
  );

  type Value = AboutStoryValuesData["values"][number];
  const values = mapList<Value, Value>(doc.values, fallback.storyValues.values, (row) => {
    const title = asString(row.title);
    const description = asString(row.description);
    return title && description ? { title, description } : null;
  });

  const storyParagraphs = textRows(doc.storyParagraphs);
  const titleMarkup = asString(doc.teamTitle);
  const titleLines = titleMarkup ? parseMarkupLines(titleMarkup) : [];
  const introLines = textRows(doc.teamIntro);
  const leaders = fallback.leadersIntro;

  const leadersParagraphs: AboutParagraphPart[][] | undefined = introLines.length
    ? [
        introLines.map((text, index) => ({
          text,
          color: MID,
          ...(index > 0 ? { breakBefore: true } : {}),
        })),
      ]
    : leaders.paragraphs;

  return {
    hero: {
      ...fallback.hero,
      tag: pick(doc.heroTag, fallback.hero.tag),
      titleLead: pick(doc.heroTitleLead, fallback.hero.titleLead),
      titleMid: pick(doc.heroTitleMid, fallback.hero.titleMid),
      titleHighlight: pick(doc.heroTitleHighlight, fallback.hero.titleHighlight),
      body: pick(doc.heroBody, fallback.hero.body),
      media: { ...fallback.hero.media, poster: poster.src, alt: poster.alt },
    },
    featuresGrid: { items: workItems as Feature[] },
    storyValues: {
      label: pick(doc.storyLabel, fallback.storyValues.label),
      title: pick(doc.storyTitle, fallback.storyValues.title),
      titleAccent: pick(doc.storyTitleAccent, fallback.storyValues.titleAccent),
      lead: pick(doc.storyLead, fallback.storyValues.lead),
      paragraphs: storyParagraphs.length ? storyParagraphs : fallback.storyValues.paragraphs,
      valuesLabel: pick(doc.valuesLabel, fallback.storyValues.valuesLabel),
      values: values as Value[],
    },
    leadersIntro: {
      ...leaders,
      label: pick(doc.teamLabel, leaders.label ?? ""),
      title: titleLines.length ? titleLines : leaders.title,
      paragraphs: leadersParagraphs,
    },
    tiers: buildTiers(doc.divisions, teamDocs.docs.map(asDoc)) ?? fallback.tiers,
  };
}

const loadCachedAbout = unstable_cache(fetchAboutFromCms, ["cms-about", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.about, CMS_TAGS.media],
  revalidate: false,
});

export async function getAboutContent(): Promise<AboutContent> {
  return resolveContent("about", loadCachedAbout, staticAboutContent());
}
