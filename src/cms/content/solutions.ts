import { unstable_cache } from "next/cache";

import {
  getSolutionPage,
  type SolutionGridData,
  type SolutionPageData,
} from "@/data/solutions";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import { asArray, asDoc, asImage, asString, mapList, pick, textRows, type Doc } from "./docs";
import { resolveContent } from "./resolve";

function mapGrid(value: unknown, fallback: SolutionGridData): SolutionGridData {
  const group = asDoc(value);
  return {
    ...fallback,
    label: pick(group.label, fallback.label),
    title: pick(group.title, fallback.title),
    items: mapList(group.items, fallback.items, (row, base) => {
      const title = asString(row.title);
      const description = asString(row.description);
      if (!title || !description) return null;
      return {
        title,
        description,
        image: asImage(row.image, base?.image ?? { src: "", alt: title }),
      };
    }),
  };
}

function mapMetrics(rows: unknown) {
  const metrics = asArray(rows)
    .map((row) => {
      const value = asString(row.value);
      const label = asString(row.label);
      return value && label ? { value, label } : null;
    })
    .filter((metric): metric is { value: string; label: string } => metric !== null);
  return metrics.length ? metrics : undefined;
}

function mapSolutionDoc(doc: Doc, fallback: SolutionPageData): SolutionPageData {
  const meta = asDoc(doc.meta);
  const hero = asDoc(doc.hero);
  const solutionIntro = asDoc(doc.solutionIntro);
  const value = asDoc(doc.value);
  const features = asDoc(doc.features);
  const caseStudy = asDoc(doc.caseStudy);
  const heroParagraphs = textRows(hero.paragraphs);

  const stats = asArray(caseStudy.stats)
    .map((row) => {
      const statValue = asString(row.value);
      const label = asString(row.label);
      return statValue && label ? { value: statValue, label } : null;
    })
    .filter((stat): stat is { value: string; label: string } => stat !== null);

  const ctaLabel = asString(caseStudy.ctaLabel) ?? fallback.caseStudy.cta?.label;
  const ctaHref = asString(caseStudy.ctaHref) ?? fallback.caseStudy.cta?.href;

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
    problem: mapGrid(doc.problem, fallback.problem),
    solutionIntro: {
      ...fallback.solutionIntro,
      label: pick(solutionIntro.label, fallback.solutionIntro.label),
      title: pick(solutionIntro.title, fallback.solutionIntro.title),
    },
    value: {
      title: pick(value.title, fallback.value.title),
      cards: mapList(value.cards, fallback.value.cards, (row, base) => {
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
    features: {
      title: pick(features.title, fallback.features.title),
      items: mapList(features.items, fallback.features.items, (row, base) => {
        const title = asString(row.title);
        const description = asString(row.description);
        if (!title || !description) return null;
        return {
          title,
          description,
          image: asImage(row.image, base?.image ?? { src: "", alt: title }),
          metrics: mapMetrics(row.metrics),
          cta: base?.cta,
        };
      }),
    },
    useCases: mapGrid(doc.useCases, fallback.useCases),
    caseStudy: {
      ...fallback.caseStudy,
      label: pick(caseStudy.label, fallback.caseStudy.label),
      title: pick(caseStudy.title, fallback.caseStudy.title),
      description: pick(caseStudy.description, fallback.caseStudy.description),
      quote: pick(caseStudy.quote, fallback.caseStudy.quote),
      stats: stats.length ? stats : fallback.caseStudy.stats,
      cta: ctaLabel && ctaHref ? { label: ctaLabel, href: ctaHref } : undefined,
      logo: fallback.caseStudy.logo
        ? asImage(caseStudy.logo, fallback.caseStudy.logo)
        : undefined,
    },
  };
}

async function fetchSolutionPageFromCms(slug: string): Promise<SolutionPageData | null> {
  const fallback = getSolutionPage(slug);
  if (!fallback) return null;

  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "solution-pages",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });

  const doc = asArray(result.docs)[0];
  if (!doc) return null;
  return mapSolutionDoc(doc, fallback);
}

const loadCachedSolutionPage = unstable_cache(fetchSolutionPageFromCms, ["cms-solution-page", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.solutions, CMS_TAGS.media],
  revalidate: false,
});

/** A solution page (static data unless CMS mode is on and the page is seeded). */
export async function getSolutionPageContent(
  slug: string,
): Promise<SolutionPageData | undefined> {
  const fallback = getSolutionPage(slug);
  if (!fallback) return undefined;
  return resolveContent(
    `solution-page:${slug}`,
    () => loadCachedSolutionPage(slug),
    fallback,
  );
}
