import { unstable_cache } from "next/cache";

import type { AboutParagraphPart, AboutSectionIntroData, AboutTitlePart } from "@/data/about";
import {
  careerApply,
  careerCultureIntro,
  careerDepartments,
  careerHero,
  careerJobBoardHeading,
  careerJobs,
  careerLocations,
  type CareerJob,
} from "@/data/careers";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import { cleanList, mediaToImage, resolveContent } from "./resolve";
import type { CareersContent } from "./types";

type JobDoc = {
  id: number | string;
  title?: string | null;
  department?: string | null;
  employmentType?: string | null;
  location?: string | null;
  description?: string | null;
  isOpen?: boolean | null;
};

type CareersPageDoc = {
  heroImage?: { url?: string | null; alt?: string | null } | number | string | null;
  cultureLabel?: string | null;
  headlineLead?: string | null;
  headlineStrong?: string | null;
  headlineTail?: string | null;
  paragraphs?: Array<{ text?: string | null } | null> | null;
  jobBoardHeading?: string | null;
  locations?: Array<{ label?: string | null } | null> | null;
  departments?: Array<{ label?: string | null } | null> | null;
  applyEmail?: string | null;
  applyIntro?: string | null;
};

export function staticCareersContent(): CareersContent {
  return {
    hero: { src: careerHero.image.src, alt: careerHero.image.alt },
    culture: careerCultureIntro as unknown as AboutSectionIntroData,
    jobBoardHeading: careerJobBoardHeading,
    locations: [...careerLocations],
    departments: [...careerDepartments],
    jobs: careerJobs,
    apply: { email: careerApply.email, intro: careerApply.intro },
  };
}

function buildCulture(doc: CareersPageDoc, fallback: AboutSectionIntroData): AboutSectionIntroData {
  const lead = doc.headlineLead?.trim();
  if (!lead) return fallback;

  const firstLine: AboutTitlePart[] = [lead];
  if (doc.headlineStrong?.trim()) firstLine.push({ strong: doc.headlineStrong });
  const lines: AboutTitlePart[][] = [firstLine];
  if (doc.headlineTail?.trim()) lines.push([doc.headlineTail]);

  const paragraphs: AboutParagraphPart[][] = cleanList(doc.paragraphs).map(
    (text, index) => [index === 0 ? { text } : { text, breakBefore: true }],
  );

  return {
    ...fallback,
    label: doc.cultureLabel?.trim() || fallback.label,
    titles: [lines],
    paragraphs: paragraphs.length ? paragraphs : fallback.paragraphs,
  };
}

async function fetchCareersFromCms(): Promise<CareersContent | null> {
  const payload = await getPayloadClient();
  const fallback = staticCareersContent();

  const [page, jobResult] = await Promise.all([
    payload.findGlobal({ slug: "careers-page", depth: 1 }),
    payload.find({
      collection: "jobs",
      limit: 500,
      depth: 0,
      sort: "order",
      pagination: false,
      where: { isOpen: { not_equals: false } },
    }),
  ]);

  const doc = page as unknown as CareersPageDoc;
  const jobDocs = jobResult.docs as unknown as JobDoc[];

  const jobs: CareerJob[] = jobDocs
    .filter((job) => job.title && job.department && job.location)
    .map((job) => ({
      id: String(job.id),
      title: job.title as string,
      department: job.department as string,
      employmentType: job.employmentType || "Full-time",
      location: job.location as string,
      description: job.description?.trim() || undefined,
    }));

  const hasPageCopy = Boolean(doc.headlineLead?.trim() || doc.jobBoardHeading?.trim());
  // Nothing seeded yet: keep the existing site content.
  if (!jobs.length && !hasPageCopy && !doc.applyEmail) return null;

  const withExtras = (listed: string[], used: string[]) => [
    ...listed,
    ...used.filter((value) => !listed.includes(value)),
  ];
  const listedLocations = cleanList(doc.locations, "label");
  const listedDepartments = cleanList(doc.departments, "label");

  return {
    hero: mediaToImage(doc.heroImage, fallback.hero),
    culture: buildCulture(doc, fallback.culture),
    jobBoardHeading: doc.jobBoardHeading?.trim() || fallback.jobBoardHeading,
    locations: withExtras(
      listedLocations.length ? listedLocations : fallback.locations,
      jobs.map((job) => job.location),
    ),
    departments: withExtras(
      listedDepartments.length ? listedDepartments : fallback.departments,
      jobs.map((job) => job.department),
    ),
    jobs,
    apply: {
      email: doc.applyEmail?.trim() || fallback.apply.email,
      intro: doc.applyIntro?.trim() || fallback.apply.intro,
    },
  };
}

const loadCachedCareers = unstable_cache(fetchCareersFromCms, ["cms-careers", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.careers, CMS_TAGS.media],
  revalidate: false,
});

export async function getCareersContent(): Promise<CareersContent> {
  return resolveContent("careers", loadCachedCareers, staticCareersContent());
}
