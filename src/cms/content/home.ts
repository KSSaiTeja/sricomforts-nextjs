import { unstable_cache } from "next/cache";

import {
  featuresSteps,
  formSection,
  logoWallIntro,
  projectShowcase,
  sectionIntros,
  type ProjectShowcaseItem,
  type SectionIntroductionData,
  type TitlePart,
} from "@/data/homepage";
import { FEATURES_STEP_VIDEOS } from "@/lib/assets/localPaths";
import {
  PRODUCT_SHOP_LABEL,
  PRODUCT_VIEW_LABEL,
  productCatalogItems,
  productCategoryOptions,
  type ProductCatalogItem,
  type ProductCategory,
  type ProductSpec,
  type ProductVariant,
} from "@/data/productCatalog";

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
import { parseMarkup, toMarkup, type MarkupPart } from "./markup";
import { resolveContent } from "./resolve";
import type { ContactFormContent } from "./types";

/** Home page sections an editor can switch on or off, in page order. */
export const HOME_SECTION_KEYS = [
  "logoWall",
  "products",
  "stats",
  "bridge",
  "howItWorks",
  "projects",
  "testimonials",
  "awards",
  "contactForm",
] as const;

export type HomeSectionKey = (typeof HOME_SECTION_KEYS)[number];

/** CMS field that switches each section on or off. */
export const HOME_SECTION_FIELDS: Record<HomeSectionKey, string> = {
  logoWall: "showLogoWall",
  products: "showProducts",
  stats: "showStats",
  bridge: "showBridge",
  howItWorks: "showHowItWorks",
  projects: "showProjects",
  testimonials: "showTestimonials",
  awards: "showAwards",
  contactForm: "showContactForm",
};

export type ProductsSectionContent = {
  label: string;
  title: string | TitlePart[];
  viewLabel: string;
  shopLabel: string;
  items: ProductCatalogItem[];
};

export type HowItWorksStep = {
  label: string;
  /** Video file, paired with the step by position (stays in code). */
  media?: string;
  /** Optional poster image shown while the video loads. */
  poster?: string;
};

export type HomeContent = {
  sections: Record<HomeSectionKey, boolean>;
  bridge: SectionIntroductionData;
  industry: SectionIntroductionData;
  logoWallIntro: string;
  products: ProductsSectionContent;
  steps: HowItWorksStep[];
  projects: ProjectShowcaseItem[];
  form: ContactFormContent;
};

function allSectionsVisible(): Record<HomeSectionKey, boolean> {
  return Object.fromEntries(HOME_SECTION_KEYS.map((key) => [key, true])) as Record<
    HomeSectionKey,
    boolean
  >;
}

export function staticHomeContent(): HomeContent {
  return {
    sections: allSectionsVisible(),
    bridge: sectionIntros.bridge as unknown as SectionIntroductionData,
    industry: sectionIntros.industry as unknown as SectionIntroductionData,
    logoWallIntro,
    products: {
      label: sectionIntros.productCatalog.label,
      title: sectionIntros.productCatalog.title as unknown as TitlePart[],
      viewLabel: PRODUCT_VIEW_LABEL,
      shopLabel: PRODUCT_SHOP_LABEL,
      items: productCatalogItems,
    },
    steps: featuresSteps.items.map((item) => ({ label: item.label, media: item.media })),
    projects: projectShowcase.items.map((item) => ({
      ...item,
      image: { ...item.image },
    })),
    form: {
      title: [...formSection.title],
      subtitle: formSection.subtitle,
      bullets: [...formSection.bullets],
      trusted: formSection.trusted,
      logoStripe: formSection.logoStripe,
      helpOptions: [...formSection.helpOptions],
      successMessage: formSection.successMessage,
    },
  };
}

/** The static bridge headline as editor-friendly `**bold**` text (used to seed the CMS). */
export function bridgeTitleMarkup(): string {
  return toMarkup(sectionIntros.bridge.title as unknown as MarkupPart[]);
}

/** The static products headline as editor-friendly `**bold**` text (used to seed the CMS). */
export function productsTitleMarkup(): string {
  return toMarkup(sectionIntros.productCatalog.title as unknown as MarkupPart[]);
}

const CATEGORY_IDS = new Set<string>(productCategoryOptions.map((option) => option.id));

function mapSpecs(rows: unknown): ProductSpec[] {
  return asArray(rows)
    .map((row) => ({ label: asString(row.label), value: asString(row.value) }))
    .filter((row): row is ProductSpec => Boolean(row.label && row.value));
}

function mapProduct(doc: Doc): ProductCatalogItem | null {
  const name = asString(doc.name);
  const image = asImage(doc.image, { src: "", alt: name ?? "" });
  if (!name || !image.src) return null;

  const categories = (Array.isArray(doc.categories) ? doc.categories : []).filter(
    (value): value is ProductCategory => typeof value === "string" && CATEGORY_IDS.has(value),
  );
  const id = String(doc.id);

  const variants = asArray(doc.variants)
    .map((row, index): ProductVariant | null => {
      const variantName = asString(row.name);
      if (!variantName) return null;
      const variantImage = asImage(row.image, image);
      const specs = mapSpecs(row.specs);
      return {
        id: `${id}-variant-${index}`,
        name: variantName,
        image: variantImage.src || image.src,
        imageAlt: variantImage.alt || variantName,
        tagline: asString(row.tagline),
        specs: specs.length ? specs : undefined,
      };
    })
    .filter((variant): variant is ProductVariant => variant !== null);

  const shopHref = doc.hasShopLink ? asString(doc.shopHref)?.trim() : undefined;

  return {
    id,
    name,
    tagline: pick(doc.tagline, ""),
    categories,
    specs: mapSpecs(doc.specs),
    isNewLaunch: Boolean(doc.isNewLaunch),
    image: image.src,
    imageAlt: image.alt || name,
    href: pick(doc.href, "/contact"),
    shopHref,
    variants: variants.length ? variants : undefined,
  };
}

function mapVisibility(doc: Doc): Record<HomeSectionKey, boolean> {
  const sections = allSectionsVisible();
  for (const key of HOME_SECTION_KEYS) {
    // Missing means "never switched off", so the section stays visible.
    sections[key] = doc[HOME_SECTION_FIELDS[key]] !== false;
  }
  return sections;
}

async function fetchHomeFromCms(): Promise<HomeContent | null> {
  const payload = await getPayloadClient();
  const fallback = staticHomeContent();

  const [globalDoc, productDocs] = await Promise.all([
    payload.findGlobal({ slug: "home-page", depth: 1 }) as unknown,
    payload.find({
      collection: "products",
      sort: "order",
      limit: 200,
      depth: 1,
      pagination: false,
    }),
  ]);

  const doc = asDoc(globalDoc);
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

  // Products and steps are only trusted once the home page has been seeded with them. Before
  // that the built-in catalog shows, so a deploy never blanks the section. After that the list
  // in the admin is the truth, even when an editor has deleted every product.
  const sectionsSeeded = Boolean(asString(doc.productsTitle));

  const productsTitle = asString(doc.productsTitle);
  const products: ProductsSectionContent = sectionsSeeded
    ? {
        label: pick(doc.productsLabel, fallback.products.label),
        title: productsTitle ? parseMarkup(productsTitle) : fallback.products.title,
        viewLabel: pick(doc.productsViewLabel, fallback.products.viewLabel),
        shopLabel: pick(doc.productsShopLabel, fallback.products.shopLabel),
        items: productDocs.docs
          .map((row) => mapProduct(asDoc(row)))
          .filter((item): item is ProductCatalogItem => item !== null),
      }
    : fallback.products;

  const steps = mapList<HowItWorksStep, HowItWorksStep>(
    doc.steps,
    fallback.steps,
    (row, base, index) => {
      const label = asString(row.label);
      if (!label) return null;
      return {
        label,
        media: base?.media ?? FEATURES_STEP_VIDEOS[index],
        poster: asImage(row.poster, { src: "", alt: "" }).src || undefined,
      };
    },
  );

  const formTitle = textRows(doc.formTitle);
  const formBullets = textRows(doc.formBullets);
  const formHelp = textRows(doc.formHelpOptions);

  return {
    sections: mapVisibility(doc),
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
    products,
    steps: steps as HowItWorksStep[],
    projects: projects as ProjectShowcaseItem[],
    form: {
      title: formTitle.length ? formTitle : fallback.form.title,
      subtitle: pick(doc.formSubtitle, fallback.form.subtitle),
      bullets: formBullets.length ? formBullets : fallback.form.bullets,
      trusted: pick(doc.formTrusted, fallback.form.trusted),
      logoStripe: fallback.form.logoStripe,
      helpOptions: formHelp.length ? formHelp : fallback.form.helpOptions,
      successMessage: pick(doc.formSuccessMessage, fallback.form.successMessage),
    },
  };
}

const loadCachedHome = unstable_cache(fetchHomeFromCms, ["cms-home", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.home, CMS_TAGS.media],
  revalidate: false,
});

export async function getHomeContent(): Promise<HomeContent> {
  return resolveContent("home", loadCachedHome, staticHomeContent());
}
