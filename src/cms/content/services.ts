import { unstable_cache } from "next/cache";

import { getServicePage, type ServicePageData } from "@/data/services";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import { asArray, asDoc, asImage, asString, mapList, pick, textRows, type Doc } from "./docs";
import { resolveContent } from "./resolve";

function withCta(row: Doc, fallback: { label: string; href: string } | undefined) {
  const label = asString(row.ctaLabel) ?? fallback?.label;
  const href = asString(row.ctaHref) ?? fallback?.href;
  return label && href ? { label, href } : undefined;
}

function mapServiceDoc(doc: Doc, fallback: ServicePageData): ServicePageData {
  const meta = asDoc(doc.meta);
  const hero = asDoc(doc.hero);
  const darkIntro = asDoc(doc.darkIntro);
  const heroParagraphs = textRows(hero.paragraphs);
  const darkParagraphs = textRows(darkIntro.paragraphs);

  return {
    slug: fallback.slug,
    meta: {
      title: pick(meta.title, fallback.meta.title),
      description: pick(meta.description, fallback.meta.description),
    },
    hero: {
      ...fallback.hero,
      label: pick(hero.label, fallback.hero.label),
      title: pick(hero.title, fallback.hero.title),
      paragraphs: heroParagraphs.length ? heroParagraphs : fallback.hero.paragraphs,
    },
    darkIntro: {
      ...fallback.darkIntro,
      title: pick(darkIntro.title, fallback.darkIntro.title),
      paragraphs: darkParagraphs.length ? darkParagraphs : fallback.darkIntro.paragraphs,
    },
    breakdownIntro: {
      ...fallback.breakdownIntro,
      title: pick(doc.breakdownTitle, fallback.breakdownIntro.title),
    },
    featuresGrid: {
      ...fallback.featuresGrid,
      items: mapList(doc.features, fallback.featuresGrid.items, (row, base) => {
        const title = asString(row.title);
        const description = asString(row.description);
        if (!title || !description) return null;
        return {
          label: pick(row.label, base?.label ?? ""),
          title,
          description,
          image: asImage(row.image, base?.image ?? { src: "", alt: title }),
          cta: withCta(row, base?.cta),
        };
      }),
    },
    platformCarousel: {
      label: pick(doc.carouselLabel, fallback.platformCarousel.label),
      title: pick(doc.carouselTitle, fallback.platformCarousel.title),
      copy: pick(doc.carouselCopy, fallback.platformCarousel.copy),
      items: mapList(doc.carouselItems, fallback.platformCarousel.items, (row, base, index) => {
        const title = asString(row.title);
        const description = asString(row.description);
        if (!title || !description) return null;
        // Slide colours are part of the fixed design: reuse the static surface by position.
        const surface =
          base ?? fallback.platformCarousel.items[index % fallback.platformCarousel.items.length];
        return {
          tabLabel: pick(row.tabLabel, base?.tabLabel ?? title),
          title,
          description,
          image: asImage(row.image, base?.image ?? { src: "", alt: title }),
          backgroundColor: surface.backgroundColor,
          color: surface.color,
          cta: base?.cta,
        };
      }),
    },
    value: {
      title: pick(doc.valueTitle, fallback.value.title),
      cards: mapList(doc.valueCards, fallback.value.cards, (row, base) => {
        const title = asString(row.title);
        const copy = asString(row.copy);
        if (!title || !copy) return null;
        return {
          title,
          copy,
          image: asImage(row.image, base?.image ?? { src: "", alt: title }),
        };
      }),
    },
  };
}

async function fetchServicePageFromCms(slug: string): Promise<ServicePageData | null> {
  const fallback = getServicePage(slug);
  if (!fallback) return null;

  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "service-pages",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });

  const doc = asArray(result.docs)[0];
  if (!doc) return null;
  return mapServiceDoc(doc, fallback);
}

const loadCachedServicePage = unstable_cache(fetchServicePageFromCms, ["cms-service-page", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.services, CMS_TAGS.media],
  revalidate: false,
});

/** A service page (static data unless CMS mode is on and the page is seeded). */
export async function getServicePageContent(
  slug: string,
): Promise<ServicePageData | undefined> {
  const fallback = getServicePage(slug);
  if (!fallback) return undefined;
  return resolveContent(
    `service-page:${slug}`,
    () => loadCachedServicePage(slug),
    fallback,
  );
}
