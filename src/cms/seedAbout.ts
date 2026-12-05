import type { Payload } from "payload";

import {
  aboutFeaturesGrid,
  aboutHero,
  aboutLeadersIntro,
  aboutStoryValues,
} from "@/data/about";
import type { ProductCatalogItem } from "@/data/productCatalog";
import { hierarchyTiers } from "@/data/teamHierarchy";

import { bridgeTitleMarkup, productsTitleMarkup, staticHomeContent } from "./content/home";
import { leadersIntroLines, leadersTitleMarkup } from "./content/about";
import { staticSharedContent } from "./content/shared";
import { getPayloadClient } from "./getPayloadClient";
import { revalidateAbout, revalidateHome, revalidateShared } from "./revalidate";
import { isGlobalEmpty, type SeedOptions } from "./seedContent";
import { ensureMedia } from "./seedMedia";

type Img = { src: string; alt: string };

const rows = (values: readonly string[] | undefined) =>
  (values ?? []).map((text) => ({ text }));

async function image(payload: Payload, img: Img | undefined) {
  if (!img) return undefined;
  const media = await ensureMedia(payload, img.src, img.alt);
  return { media: media ?? undefined, alt: img.alt };
}

async function exists(
  payload: Payload,
  collection: "team-members" | "testimonials" | "awards" | "products",
  where: Record<string, { equals: string }>,
) {
  const found = await payload.find({
    collection,
    where,
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  return Boolean(found.docs[0]);
}

/** About page copy + team members (collection entries are only created when missing). */
export async function seedAbout({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  let pageSeeded = false;
  let members = 0;

  if (force || (await isGlobalEmpty(payload, "about-page", "heroTag"))) {
    await payload.updateGlobal({
      slug: "about-page",
      data: {
        heroTag: aboutHero.tag,
        heroTitleLead: aboutHero.titleLead,
        heroTitleMid: aboutHero.titleMid,
        heroTitleHighlight: aboutHero.titleHighlight,
        heroBody: aboutHero.body,
        heroPoster: await image(payload, {
          src: aboutHero.media.poster,
          alt: aboutHero.media.alt,
        }),
        workItems: await Promise.all(
          aboutFeaturesGrid.items.map(async (item) => ({
            title: item.title,
            description: item.description,
            image: await image(payload, item.image),
          })),
        ),
        storyLabel: aboutStoryValues.label,
        storyTitle: aboutStoryValues.title,
        storyTitleAccent: aboutStoryValues.titleAccent,
        storyLead: aboutStoryValues.lead,
        storyParagraphs: rows(aboutStoryValues.paragraphs),
        valuesLabel: aboutStoryValues.valuesLabel,
        values: aboutStoryValues.values.map((value) => ({ ...value })),
        teamLabel: aboutLeadersIntro.label,
        teamTitle: leadersTitleMarkup(),
        teamIntro: rows(leadersIntroLines()),
        divisions: hierarchyTiers.map((tier) => ({
          division: tier.id,
          tierNumber: tier.tierNumber,
          tierName: tier.tierName,
          title: tier.title,
          tagline: tier.tagline,
        })),
      },
      overrideAccess: true,
    });
    pageSeeded = true;
  }

  let order = 0;
  for (const tier of hierarchyTiers) {
    for (const member of tier.members) {
      order += 10;
      if (await exists(payload, "team-members", { name: { equals: member.name } })) continue;
      const photo = await ensureMedia(
        payload,
        member.image,
        `${member.name}, ${member.role}`,
      );
      if (!photo) continue;
      await payload.create({
        collection: "team-members",
        data: {
          name: member.name,
          role: member.role,
          badge: member.badge,
          division: tier.id,
          isLead: Boolean(member.isLead),
          photo,
          bio: rows(member.bio),
          order,
        },
        overrideAccess: true,
      });
      members += 1;
    }
  }

  await revalidateAbout();
  return { page: pageSeeded, members };
}

/** Products shown in the home page catalog. Entries that already exist (same name) are never touched. */
async function seedProducts(payload: Payload, items: ProductCatalogItem[]) {
  let created = 0;

  for (const [index, item] of items.entries()) {
    if (await exists(payload, "products", { name: { equals: item.name } })) continue;

    const spec = (specs: readonly { label: string; value: string }[] | undefined) =>
      (specs ?? []).map(({ label, value }) => ({ label, value }));

    await payload.create({
      collection: "products",
      data: {
        name: item.name,
        tagline: item.tagline,
        image: await image(payload, { src: item.image, alt: item.imageAlt }),
        categories: item.categories,
        isNewLaunch: Boolean(item.isNewLaunch),
        href: item.href,
        hasShopLink: Boolean(item.shopHref),
        shopHref: item.shopHref,
        specs: spec(item.specs),
        variants: await Promise.all(
          (item.variants ?? []).map(async (variant) => ({
            name: variant.name,
            image: await image(payload, { src: variant.image, alt: variant.imageAlt }),
            tagline: variant.tagline,
            specs: spec(variant.specs),
          })),
        ),
        order: (index + 1) * 10,
      },
      overrideAccess: true,
    });
    created += 1;
  }

  return created;
}

/**
 * Home page copy, product catalog, step text and contact form copy.
 *
 * The page is filled in two independent steps so a database seeded before the home sections
 * existed only gains the new content: the original intro and projects (keyed on `bridgeTitle`),
 * then the products heading, steps, form copy and section switches (keyed on `productsTitle`).
 * Existing edits are kept unless `force` is set. Products are never overwritten.
 */
export async function seedHome({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  const content = staticHomeContent();
  let page = false;
  let sections = false;

  if (force || (await isGlobalEmpty(payload, "home-page", "bridgeTitle"))) {
    await payload.updateGlobal({
      slug: "home-page",
      data: {
        bridgeTitle: bridgeTitleMarkup(),
        industryLabel: content.industry.label,
        industryTitle: String(content.industry.title),
        logoWallIntro: content.logoWallIntro,
        projects: await Promise.all(
          content.projects.map(async (project) => ({
            sector: project.sector,
            title: project.title,
            location: project.location,
            href: project.href,
            image: await image(payload, project.image),
          })),
        ),
      },
      overrideAccess: true,
    });
    page = true;
  }

  if (force || (await isGlobalEmpty(payload, "home-page", "productsTitle"))) {
    await payload.updateGlobal({
      slug: "home-page",
      data: {
        productsLabel: content.products.label,
        productsTitle: productsTitleMarkup(),
        productsViewLabel: content.products.viewLabel,
        productsShopLabel: content.products.shopLabel,
        steps: content.steps.map((step) => ({ label: step.label })),
        formTitle: rows(content.form.title),
        formSubtitle: content.form.subtitle,
        formBullets: rows(content.form.bullets),
        formTrusted: content.form.trusted,
        formHelpOptions: rows(content.form.helpOptions),
        formSuccessMessage: content.form.successMessage,
        showLogoWall: true,
        showProducts: true,
        showStats: true,
        showBridge: true,
        showHowItWorks: true,
        showProjects: true,
        showTestimonials: true,
        showAwards: true,
        showContactForm: true,
      },
      overrideAccess: true,
    });
    sections = true;
  }

  const products = await seedProducts(payload, content.products.items);

  await revalidateHome();
  return { page, sections, products };
}

/** Numbers, testimonials and awards (shared by home + About). */
export async function seedShared({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  const content = staticSharedContent();
  let pageSeeded = false;
  let testimonials = 0;
  let awards = 0;

  if (force || (await isGlobalEmpty(payload, "shared-sections", "testimonialsTitle"))) {
    const { section } = content.testimonials;
    const { experience, section: awardsSection } = content.awards;
    await payload.updateGlobal({
      slug: "shared-sections",
      data: {
        stats: content.stats.map((stat) => ({
          title: stat.title,
          accent: stat.accent,
          body: stat.body,
        })),
        testimonialsLabel: section.label,
        testimonialsTitle: section.title,
        testimonialsSubtitle: section.subtitle,
        testimonialsCtaPrompt: section.ctaPrompt,
        testimonialsCtaLabel: section.ctaLabel,
        testimonialsCtaHref: section.ctaHref,
        experienceYears: experience.years,
        experienceYearsLabel: experience.yearsLabel,
        experienceImage: await image(payload, {
          src: experience.yearsImage,
          alt: `${experience.years} years since 2001`,
        }),
        experienceTitleLead: experience.titleLead,
        experienceTitleAccent: experience.titleAccent,
        experienceBody: experience.body,
        experienceStats: experience.stats.map((stat) => ({ ...stat })),
        awardsLabel: awardsSection.label,
        awardsTitleLead: awardsSection.titleLead,
        awardsTitleAccent: awardsSection.titleAccent,
        awardsTitleTrail: awardsSection.titleTrail,
      },
      overrideAccess: true,
    });
    pageSeeded = true;
  }

  for (const [index, item] of content.testimonials.items.entries()) {
    if (await exists(payload, "testimonials", { name: { equals: item.name }, company: { equals: item.company } })) {
      continue;
    }
    const document = item.documentUrl
      ? await ensureMedia(payload, item.documentUrl, item.documentLabel ?? item.name)
      : null;
    const photo = item.image ? await ensureMedia(payload, item.image, item.imageAlt ?? item.name) : null;
    await payload.create({
      collection: "testimonials",
      data: {
        name: item.name,
        role: item.role,
        company: item.company,
        badge: item.badge,
        headline: item.headline,
        body: item.body,
        rating: item.rating,
        photo: photo ?? undefined,
        document: document ?? undefined,
        documentLabel: item.documentLabel,
        order: (index + 1) * 10,
      },
      overrideAccess: true,
    });
    testimonials += 1;
  }

  // Drop retired BNI (and similar) awards so CMS matches the public catalogue.
  {
    const retired = await payload.find({
      collection: "awards",
      where: {
        or: [
          { title: { contains: "BNI" } },
          { title: { contains: "Best Referral Quality" } },
        ],
      },
      limit: 50,
      depth: 0,
      overrideAccess: true,
      pagination: false,
    });
    for (const doc of retired.docs) {
      await payload.delete({
        collection: "awards",
        id: doc.id,
        overrideAccess: true,
      });
    }
  }

  for (const [index, item] of content.awards.section.items.entries()) {
    const fields = {
      title: item.title,
      year: item.year,
      category: item.category,
      presenter: item.presenter,
      event: item.event,
      scope: item.scope,
      recipient: item.recipient,
      citation: item.citation,
      description: item.description,
      order: (index + 1) * 10,
    };
    const found = await payload.find({
      collection: "awards",
      where: {
        title: { equals: item.title },
        year: { equals: item.year },
        scope: { equals: item.scope },
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    const current = found.docs[0];

    if (current) {
      // Keep CMS fields in sync. Refresh the photo when missing, or when force-seeding
      // after studio image updates.
      const needsPhoto = force || !current.image?.media;
      const media = needsPhoto
        ? await ensureMedia(payload, item.image, item.alt, { force })
        : null;
      await payload.update({
        collection: "awards",
        id: current.id,
        data:
          media != null
            ? { ...fields, image: { media, alt: item.alt } }
            : fields,
        overrideAccess: true,
      });
      awards += 1;
      continue;
    }

    const media = await ensureMedia(payload, item.image, item.alt, { force });
    if (!media) continue;
    await payload.create({
      collection: "awards",
      data: { ...fields, image: { media, alt: item.alt } },
      overrideAccess: true,
    });
    awards += 1;
  }

  await revalidateShared();
  return { page: pageSeeded, testimonials, awards };
}
