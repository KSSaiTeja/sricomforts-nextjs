import type { Payload } from "payload";

import {
  aboutFeaturesGrid,
  aboutHero,
  aboutLeadersIntro,
  aboutStoryValues,
} from "@/data/about";
import { hierarchyTiers } from "@/data/teamHierarchy";

import { bridgeTitleMarkup, staticHomeContent } from "./content/home";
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
  collection: "team-members" | "testimonials" | "awards",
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

/** Home page intro copy and project showcase. */
export async function seedHome({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();
  if (!force && !(await isGlobalEmpty(payload, "home-page", "bridgeTitle"))) {
    return { page: false };
  }

  const content = staticHomeContent();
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

  await revalidateHome();
  return { page: true };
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

  for (const [index, item] of content.awards.section.items.entries()) {
    if (
      await exists(payload, "awards", {
        title: { equals: item.title },
        year: { equals: item.year },
        scope: { equals: item.scope },
      })
    ) {
      continue;
    }
    const media = await ensureMedia(payload, item.image, item.alt);
    if (!media) continue;
    await payload.create({
      collection: "awards",
      data: {
        title: item.title,
        year: item.year,
        category: item.category,
        presenter: item.presenter,
        event: item.event,
        scope: item.scope,
        recipient: item.recipient,
        citation: item.citation,
        description: item.description,
        image: { media, alt: item.alt },
        order: (index + 1) * 10,
      },
      overrideAccess: true,
    });
    awards += 1;
  }

  await revalidateShared();
  return { page: pageSeeded, testimonials, awards };
}
