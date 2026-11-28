import { unstable_cache } from "next/cache";

import {
  awardsSection,
  experienceSection,
  type AwardItem,
  type AwardsSectionData,
  type ExperienceSectionData,
} from "@/data/awards";
import { statsBento, type StatsBentoItem } from "@/data/homepage";
import {
  testimonials,
  testimonialsSection,
  type Testimonial,
  type TestimonialsSectionData,
} from "@/data/testimonials";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_TAGS } from "../tags";
import { asArray, asDoc, asImage, asString, mapList, pick, type Doc } from "./docs";
import { resolveContent } from "./resolve";

/** Sections shared by the home page and /about. */
export type SharedContent = {
  stats: StatsBentoItem[];
  testimonials: { section: TestimonialsSectionData; items: Testimonial[] };
  awards: { experience: ExperienceSectionData; section: AwardsSectionData };
};

export function staticSharedContent(): SharedContent {
  return {
    stats: statsBento.items.map((item) => ({ ...item })),
    testimonials: { section: { ...testimonialsSection }, items: [...testimonials] },
    awards: {
      experience: { ...experienceSection, stats: [...experienceSection.stats] },
      section: { ...awardsSection, items: [...awardsSection.items] },
    },
  };
}

function urlOf(value: unknown): string | undefined {
  return asString(asDoc(value).url);
}

function mapTestimonial(doc: Doc): Testimonial | null {
  const name = asString(doc.name);
  const body = asString(doc.body);
  if (!name || !body) return null;
  const photo = asDoc(doc.photo);
  const rating = Number(doc.rating);
  return {
    id: String(doc.id),
    name,
    role: pick(doc.role, ""),
    company: pick(doc.company, ""),
    headline: pick(doc.headline, ""),
    body,
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, rating)) : 5,
    badge: asString(doc.badge),
    documentUrl: urlOf(doc.document),
    documentLabel: asString(doc.documentLabel),
    image: asString(photo.url),
    imageAlt: asString(photo.alt) ?? name,
  };
}

const AWARD_CATEGORIES: AwardItem["category"][] = [
  "Featured Recognitions",
  "All India Awards",
  "VRV Awards",
];

function mapAward(doc: Doc): AwardItem | null {
  const title = asString(doc.title);
  const image = asImage(doc.image, { src: "", alt: title ?? "" });
  if (!title || !image.src) return null;
  const category = AWARD_CATEGORIES.find((value) => value === doc.category);
  return {
    id: String(doc.id),
    year: pick(doc.year, ""),
    title,
    presenter: pick(doc.presenter, ""),
    event: pick(doc.event, ""),
    scope: pick(doc.scope, ""),
    category: category ?? "All India Awards",
    recipient: pick(doc.recipient, ""),
    citation: pick(doc.citation, title),
    description: pick(doc.description, ""),
    image: image.src,
    alt: image.alt,
  };
}

async function fetchSharedFromCms(): Promise<SharedContent | null> {
  const payload = await getPayloadClient();
  const fallback = staticSharedContent();

  const [globalDoc, testimonialDocs, awardDocs] = await Promise.all([
    payload.findGlobal({ slug: "shared-sections", depth: 1 }) as Promise<unknown>,
    payload.find({
      collection: "testimonials",
      sort: "order",
      limit: 100,
      depth: 1,
      pagination: false,
    }),
    payload.find({
      collection: "awards",
      sort: "order",
      limit: 100,
      depth: 1,
      pagination: false,
    }),
  ]);

  const doc = asDoc(globalDoc);
  const seeded =
    asArray(doc.stats).length > 0 ||
    Boolean(asString(doc.testimonialsTitle)) ||
    testimonialDocs.docs.length > 0 ||
    awardDocs.docs.length > 0;
  if (!seeded) return null;

  const stats = mapList<StatsBentoItem, StatsBentoItem>(
    doc.stats,
    fallback.stats,
    (row, base) => {
      const title = asString(row.title);
      const body = asString(row.body);
      if (!title || !body) return null;
      return {
        id: base?.id ?? `stat-${title}`,
        tone: base?.tone ?? "default",
        from: base?.from ?? "center",
        title,
        accent: asString(row.accent),
        body,
      };
    },
  );

  const testimonialItems = testimonialDocs.docs
    .map((row) => mapTestimonial(asDoc(row)))
    .filter((item): item is Testimonial => item !== null);
  const awardItems = awardDocs.docs
    .map((row) => mapAward(asDoc(row)))
    .filter((item): item is AwardItem => item !== null);

  const base = fallback.testimonials.section;
  const exp = fallback.awards.experience;
  const aw = fallback.awards.section;
  const expStats = asArray(doc.experienceStats)
    .map((row) => ({ value: asString(row.value), label: asString(row.label) }))
    .filter((row): row is { value: string; label: string } =>
      Boolean(row.value && row.label),
    );

  return {
    stats: stats as StatsBentoItem[],
    testimonials: {
      section: {
        label: pick(doc.testimonialsLabel, base.label),
        title: pick(doc.testimonialsTitle, base.title),
        subtitle: pick(doc.testimonialsSubtitle, base.subtitle),
        ctaPrompt: pick(doc.testimonialsCtaPrompt, base.ctaPrompt),
        ctaLabel: pick(doc.testimonialsCtaLabel, base.ctaLabel),
        ctaHref: pick(doc.testimonialsCtaHref, base.ctaHref),
      },
      items: testimonialItems.length ? testimonialItems : fallback.testimonials.items,
    },
    awards: {
      experience: {
        years: pick(doc.experienceYears, exp.years),
        yearsLabel: pick(doc.experienceYearsLabel, exp.yearsLabel),
        yearsImage:
          asImage(doc.experienceImage, { src: exp.yearsImage, alt: "" }).src,
        titleLead: pick(doc.experienceTitleLead, exp.titleLead),
        titleAccent: pick(doc.experienceTitleAccent, exp.titleAccent),
        body: pick(doc.experienceBody, exp.body),
        stats: expStats.length ? expStats : [...exp.stats],
      },
      section: {
        label: pick(doc.awardsLabel, aw.label),
        titleLead: pick(doc.awardsTitleLead, aw.titleLead),
        titleAccent: pick(doc.awardsTitleAccent, aw.titleAccent),
        titleTrail: pick(doc.awardsTitleTrail, aw.titleTrail),
        items: awardItems.length ? awardItems : [...aw.items],
      },
    },
  };
}

const loadCachedShared = unstable_cache(fetchSharedFromCms, ["cms-shared"], {
  tags: [CMS_TAGS.shared, CMS_TAGS.media],
  revalidate: false,
});

export async function getSharedContent(): Promise<SharedContent> {
  return resolveContent("shared-sections", loadCachedShared, staticSharedContent());
}
