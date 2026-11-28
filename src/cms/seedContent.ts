import fs from "node:fs";
import path from "node:path";

import type { Payload } from "payload";

import { blogCategories, blogPosts } from "@/data/blog";
import {
  careerApply,
  careerDepartments,
  careerHero,
  careerJobBoardHeading,
  careerJobs,
  careerLocations,
} from "@/data/careers";
import { CONTACT_ICONS } from "@/lib/assets/localPaths";

import { staticCareersContent } from "./content/careers";
import { staticContactContent } from "./content/contact";
import { paragraphsToLexical } from "./content/lexical";
import { getPayloadClient } from "./getPayloadClient";
import { revalidateBlog, revalidateCareers, revalidateContact } from "./revalidate";

export type SeedOptions = {
  /** Overwrite pages/globals that already have content. Collections are never overwritten. */
  force?: boolean;
};

type Id = number | string;

/** Upload a file from `public/` into the Media library (deduped by filename). */
async function ensureMedia(payload: Payload, src: string, alt: string): Promise<Id | null> {
  const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  if (!fs.existsSync(filePath)) {
    console.warn(`[cms:seed] image not found, skipped: ${src}`);
    return null;
  }

  const filename = path.basename(filePath);
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  if (existing.docs[0]) return existing.docs[0].id as Id;

  const created = await payload.create({
    collection: "media",
    data: { alt },
    filePath,
    overrideAccess: true,
  });
  return created.id as Id;
}

export async function isGlobalEmpty(payload: Payload, slug: string, keyField: string) {
  const doc = (await payload.findGlobal({ slug, depth: 0 })) as unknown as Record<
    string,
    unknown
  >;
  const value = doc?.[keyField];
  return !(typeof value === "string" ? value.trim() : value);
}

const rows = (values: readonly string[]) => values.map((text) => ({ text }));
const labelRows = (values: readonly string[]) => values.map((label) => ({ label }));

export async function seedBlog() {
  const payload = await getPayloadClient();
  const categoryIds = new Map<string, Id>();
  let createdCategories = 0;
  let createdPosts = 0;

  for (const [index, category] of blogCategories.entries()) {
    const existing = await payload.find({
      collection: "blog-categories",
      where: { slug: { equals: category.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    if (existing.docs[0]) {
      categoryIds.set(category.slug, existing.docs[0].id as Id);
      continue;
    }
    const created = await payload.create({
      collection: "blog-categories",
      data: { label: category.label, slug: category.slug, order: (index + 1) * 10 },
      overrideAccess: true,
    });
    categoryIds.set(category.slug, created.id as Id);
    createdCategories += 1;
  }

  for (const post of blogPosts) {
    const existing = await payload.find({
      collection: "blog-posts",
      where: { slug: { equals: post.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    if (existing.docs[0]) continue;

    const category = categoryIds.get(post.category);
    const coverImage = await ensureMedia(payload, post.image.src, post.image.alt);
    if (!category || coverImage == null) {
      console.warn(`[cms:seed] skipped article "${post.slug}" (missing category or image)`);
      continue;
    }

    await payload.create({
      collection: "blog-posts",
      data: {
        title: post.title,
        slug: post.slug,
        category,
        publishedDate: `${post.date}T12:00:00.000Z`,
        excerpt: post.excerpt,
        coverImage,
        body: paragraphsToLexical(post.body),
      },
      overrideAccess: true,
    });
    createdPosts += 1;
  }

  await revalidateBlog();
  return { categories: createdCategories, posts: createdPosts };
}

export async function seedCareers({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  let createdJobs = 0;

  for (const [index, job] of careerJobs.entries()) {
    const existing = await payload.find({
      collection: "jobs",
      where: { title: { equals: job.title } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    if (existing.docs[0]) continue;
    await payload.create({
      collection: "jobs",
      data: {
        title: job.title,
        department: job.department,
        employmentType: job.employmentType,
        location: job.location,
        isOpen: true,
        order: (index + 1) * 10,
      },
      overrideAccess: true,
    });
    createdJobs += 1;
  }

  let pageSeeded = false;
  if (force || (await isGlobalEmpty(payload, "careers-page", "jobBoardHeading"))) {
    const heroImage = await ensureMedia(payload, careerHero.image.src, careerHero.image.alt);
    const culture = staticCareersContent().culture;
    const [firstLine = [], secondLine = []] = culture.titles?.[0] ?? [];
    const strong = firstLine.find(
      (part): part is { strong: string } => typeof part === "object",
    );
    const lead = firstLine.find((part): part is string => typeof part === "string");

    await payload.updateGlobal({
      slug: "careers-page",
      data: {
        heroImage,
        cultureLabel: culture.label,
        headlineLead: lead ?? "",
        headlineStrong: strong?.strong ?? "",
        headlineTail: typeof secondLine[0] === "string" ? secondLine[0] : "",
        paragraphs: (culture.paragraphs ?? []).map((group) => ({
          text: group.map((part) => part.text).join(" "),
        })),
        jobBoardHeading: careerJobBoardHeading,
        locations: labelRows(careerLocations),
        departments: labelRows(careerDepartments),
        applyEmail: careerApply.email,
        applyIntro: careerApply.intro,
      },
      overrideAccess: true,
    });
    pageSeeded = true;
  }

  await revalidateCareers();
  return { jobs: createdJobs, page: pageSeeded };
}

const ICON_KEYS = Object.fromEntries(
  Object.entries(CONTACT_ICONS).map(([key, value]) => [value, key]),
) as Record<string, "download" | "phone" | "amc">;

export async function seedContact({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  if (!force && !(await isGlobalEmpty(payload, "contact-page", "mapTitle"))) {
    return { page: false };
  }

  const content = staticContactContent();
  const promoImage = await ensureMedia(
    payload,
    content.promo.image.src,
    content.promo.image.alt,
  );

  await payload.updateGlobal({
    slug: "contact-page",
    data: {
      formTitle: rows(content.form.title),
      formSubtitle: content.form.subtitle,
      formBullets: rows(content.form.bullets),
      formTrusted: content.form.trusted,
      formHelpOptions: rows(content.form.helpOptions),
      formSuccessMessage: content.form.successMessage,
      mapEyebrow: content.map.eyebrow,
      mapTitle: content.map.title,
      mapDirectionsLabel: content.map.directionsLabel,
      mapEmbedUrl: content.map.embedUrl,
      mapIframeTitle: content.map.iframeTitle,
      promoEyebrow: content.promo.eyebrow,
      promoTitle: content.promo.title,
      promoEmailLabel: content.promo.emailLabel,
      promoEmailPlaceholder: content.promo.emailPlaceholder,
      promoSubmitLabel: content.promo.submitLabel,
      promoSuccessMessage: content.promo.successMessage,
      promoImage,
      promoAssetUrl: content.promo.assetUrl,
      waysEyebrow: content.ways.eyebrow,
      waysTitle: content.ways.title,
      waysCards: content.ways.cards.map((card) => {
        if (card.type === "link") {
          return {
            kind: "link",
            theme: card.theme,
            title: card.title,
            description: card.description,
            icon: (card.icon && ICON_KEYS[card.icon]) || "none",
            href: card.href,
            openInNewTab: card.openInNewTab,
          };
        }
        if (card.type === "action") {
          return {
            kind: "action",
            theme: card.theme,
            title: card.title,
            description: card.description,
            icon: (card.icon && ICON_KEYS[card.icon]) || "none",
            ariaLabel: card.ariaLabel,
          };
        }
        return {
          kind: "subscribe",
          theme: card.theme,
          title: card.title,
          emailLabel: card.emailLabel,
          emailPlaceholder: card.emailPlaceholder,
          submitLabel: card.submitLabel,
          successMessage: card.successMessage,
        };
      }),
    },
    overrideAccess: true,
  });

  await revalidateContact();
  return { page: true };
}

/** Phase 2 content: Blog + Careers + Contact copy. */
export async function seedPhase2Content(options: SeedOptions = {}) {
  const blog = await seedBlog();
  const careers = await seedCareers(options);
  const contact = await seedContact(options);
  return { blog, careers, contact };
}
