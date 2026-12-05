import type { Payload } from "payload";

import { getServicePage, serviceSlugs, type ServicePageData } from "@/data/services";
import { getSolutionPage, solutionSlugs, type SolutionGridData, type SolutionPageData } from "@/data/solutions";

import { getPayloadClient } from "./getPayloadClient";
import { revalidateServices, revalidateSolutions } from "./revalidate";
import { ensureMedia } from "./seedMedia";

export type PageSeedOptions = { force?: boolean };

type Img = { src: string; alt: string };

const rows = (values: readonly string[] | undefined) =>
  (values ?? []).map((text) => ({ text }));

async function image(payload: Payload, img: Img | undefined, force = false) {
  if (!img) return undefined;
  const media = await ensureMedia(payload, img.src, img.alt, { force });
  return { media: media ?? undefined, alt: img.alt };
}

async function upsertPage(
  payload: Payload,
  collection: "service-pages" | "solution-pages",
  slug: string,
  data: Record<string, unknown>,
  force: boolean,
): Promise<"created" | "updated" | "kept"> {
  const existing = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const current = existing.docs[0];
  if (!current) {
    await payload.create({ collection, data, overrideAccess: true });
    return "created";
  }
  if (!force) return "kept";
  await payload.update({ collection, id: current.id, data, overrideAccess: true });
  return "updated";
}

async function serviceDoc(payload: Payload, page: ServicePageData, force = false) {
  return {
    pageName: page.hero.label,
    slug: page.slug,
    meta: { ...page.meta },
    hero: {
      label: page.hero.label,
      title: page.hero.title,
      paragraphs: rows(page.hero.paragraphs),
    },
    darkIntro: {
      title: page.darkIntro.title,
      paragraphs: rows(page.darkIntro.paragraphs),
    },
    breakdownTitle: page.breakdownIntro.title,
    features: await Promise.all(
      page.featuresGrid.items.map(async (item) => ({
        label: item.label,
        title: item.title,
        description: item.description,
        image: await image(payload, item.image, force),
        ctaLabel: item.cta?.label,
        ctaHref: item.cta?.href,
      })),
    ),
    carouselLabel: page.platformCarousel.label,
    carouselTitle: page.platformCarousel.title,
    carouselCopy: page.platformCarousel.copy,
    carouselItems: await Promise.all(
      page.platformCarousel.items.map(async (item) => ({
        tabLabel: item.tabLabel,
        title: item.title,
        description: item.description,
        image: await image(payload, item.image, force),
      })),
    ),
    valueTitle: page.value.title,
    valueCards: await Promise.all(
      page.value.cards.map(async (card) => ({
        title: card.title,
        copy: card.copy,
        image: await image(payload, card.image, force),
      })),
    ),
  };
}

async function gridDoc(payload: Payload, grid: SolutionGridData, force = false) {
  return {
    label: grid.label,
    title: grid.title,
    items: await Promise.all(
      grid.items.map(async (item) => ({
        title: item.title,
        description: item.description,
        image: await image(payload, item.image, force),
      })),
    ),
  };
}

async function solutionDoc(payload: Payload, page: SolutionPageData, force = false) {
  return {
    pageName: page.hero.label,
    slug: page.slug,
    meta: { ...page.meta },
    hero: {
      label: page.hero.label,
      title: page.hero.title,
      paragraphs: rows(page.hero.paragraphs),
    },
    problem: await gridDoc(payload, page.problem, force),
    solutionIntro: {
      label: page.solutionIntro.label,
      title: page.solutionIntro.title,
    },
    value: {
      title: page.value.title,
      cards: await Promise.all(
        page.value.cards.map(async (card) => ({
          title: card.title,
          copy: card.copy,
          image: await image(payload, card.image, force),
        })),
      ),
    },
    features: {
      title: page.features.title,
      items: await Promise.all(
        page.features.items.map(async (item) => ({
          title: item.title,
          description: item.description,
          image: await image(payload, item.image, force),
          metrics: item.metrics?.map((metric) => ({ ...metric })) ?? [],
        })),
      ),
    },
    useCases: await gridDoc(payload, page.useCases, force),
    caseStudy: {
      label: page.caseStudy.label,
      title: page.caseStudy.title,
      description: page.caseStudy.description,
      quote: page.caseStudy.quote,
      stats: page.caseStudy.stats.map((stat) => ({ ...stat })),
      ctaLabel: page.caseStudy.cta?.label,
      ctaHref: page.caseStudy.cta?.href,
      logo: await image(payload, page.caseStudy.logo, force),
    },
  };
}

export async function seedServices({ force = false }: PageSeedOptions = {}) {
  const payload = await getPayloadClient();
  const result = { created: 0, updated: 0, kept: 0 };

  for (const slug of serviceSlugs) {
    const page = getServicePage(slug);
    if (!page) continue;
    const outcome = await upsertPage(
      payload,
      "service-pages",
      slug,
      await serviceDoc(payload, page, force),
      force,
    );
    result[outcome] += 1;
  }

  await revalidateServices();
  return result;
}

export async function seedSolutions({ force = false }: PageSeedOptions = {}) {
  const payload = await getPayloadClient();
  const result = { created: 0, updated: 0, kept: 0 };

  for (const slug of solutionSlugs) {
    const page = getSolutionPage(slug);
    if (!page) continue;
    const outcome = await upsertPage(
      payload,
      "solution-pages",
      slug,
      await solutionDoc(payload, page, force),
      force,
    );
    result[outcome] += 1;
  }

  await revalidateSolutions();
  return result;
}
