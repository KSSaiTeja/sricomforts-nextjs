import { unstable_cache } from "next/cache";

import {
  contactMap,
  contactWaysCards,
  contactWaysGrid,
  promoBannerDownload,
} from "@/data/contact";
import { formSection } from "@/data/homepage";
import { CONTACT_ICONS } from "@/lib/assets/localPaths";

import { getPayloadClient } from "../getPayloadClient";
import { CMS_CACHE_VERSION, CMS_TAGS } from "../tags";
import { cleanList, mediaToImage, resolveContent } from "./resolve";
import type { ContactContent, ContactWayCard } from "./types";

type TextRow = { text?: string | null } | null;

type CardRow = {
  kind?: "link" | "action" | "subscribe" | null;
  theme?: "light" | "dark" | null;
  title?: string | null;
  description?: string | null;
  icon?: "none" | "download" | "phone" | "amc" | null;
  href?: string | null;
  openInNewTab?: boolean | null;
  ariaLabel?: string | null;
  emailLabel?: string | null;
  emailPlaceholder?: string | null;
  submitLabel?: string | null;
  successMessage?: string | null;
} | null;

type ContactPageDoc = {
  formTitle?: TextRow[] | null;
  formSubtitle?: string | null;
  formBullets?: TextRow[] | null;
  formTrusted?: string | null;
  formHelpOptions?: TextRow[] | null;
  formSuccessMessage?: string | null;
  mapEyebrow?: string | null;
  mapTitle?: string | null;
  mapDirectionsLabel?: string | null;
  mapEmbedUrl?: string | null;
  mapIframeTitle?: string | null;
  promoEyebrow?: string | null;
  promoTitle?: string | null;
  promoEmailLabel?: string | null;
  promoEmailPlaceholder?: string | null;
  promoSubmitLabel?: string | null;
  promoSuccessMessage?: string | null;
  promoImage?: { url?: string | null; alt?: string | null } | number | string | null;
  promoAssetUrl?: string | null;
  waysEyebrow?: string | null;
  waysTitle?: string | null;
  waysCards?: CardRow[] | null;
};

function iconFor(key: string | null | undefined): string | undefined {
  if (key === "download" || key === "phone" || key === "amc") {
    return CONTACT_ICONS[key];
  }
  return undefined;
}

export function staticContactContent(): ContactContent {
  const cards: ContactWayCard[] = contactWaysCards.map((card) => {
    if (card.type === "link") {
      return {
        type: "link",
        theme: card.theme,
        title: card.title,
        description: card.description,
        icon: card.icon,
        href: card.href,
        openInNewTab: card.openInNewTab,
      };
    }
    if (card.type === "action") {
      return {
        type: "action",
        theme: card.theme,
        title: card.title,
        description: card.description,
        icon: card.icon,
        ariaLabel: card.ariaLabel,
      };
    }
    return {
      type: "subscribe",
      theme: card.theme,
      title: card.title,
      emailLabel: card.emailLabel,
      emailPlaceholder: card.emailPlaceholder,
      submitLabel: card.submitLabel,
      successMessage: card.successMessage,
    };
  });

  return {
    form: {
      title: [...formSection.title],
      subtitle: formSection.subtitle,
      bullets: [...formSection.bullets],
      trusted: formSection.trusted,
      logoStripe: formSection.logoStripe,
      helpOptions: [...formSection.helpOptions],
      successMessage: formSection.successMessage,
    },
    map: {
      eyebrow: contactMap.eyebrow,
      title: contactMap.title,
      directionsLabel: contactMap.directionsLabel,
      iframeTitle: contactMap.iframeTitle,
      embedUrl: contactMap.embedUrl,
    },
    promo: {
      eyebrow: promoBannerDownload.eyebrow,
      title: promoBannerDownload.title,
      emailLabel: promoBannerDownload.emailLabel,
      emailPlaceholder: promoBannerDownload.emailPlaceholder,
      submitLabel: promoBannerDownload.submitLabel,
      submittingLabel: promoBannerDownload.submittingLabel,
      successMessage: promoBannerDownload.successMessage,
      image: { ...promoBannerDownload.image },
      assetUrl: promoBannerDownload.assetUrl,
    },
    ways: {
      eyebrow: contactWaysGrid.eyebrow,
      title: contactWaysGrid.title,
      cards,
    },
  };
}

function mapCard(row: CardRow, fallback: ContactWayCard | undefined): ContactWayCard | null {
  if (!row?.title || !row.kind) return null;
  const theme = row.theme === "dark" ? "dark" : "light";
  const description = row.description?.trim() || undefined;

  if (row.kind === "link") {
    if (!row.href) return null;
    return {
      type: "link",
      theme,
      title: row.title,
      description,
      icon: iconFor(row.icon),
      href: row.href,
      openInNewTab: Boolean(row.openInNewTab),
    };
  }

  if (row.kind === "action") {
    return {
      type: "action",
      theme,
      title: row.title,
      description,
      icon: iconFor(row.icon),
      ariaLabel: row.ariaLabel?.trim() || row.title,
    };
  }

  const sub = fallback?.type === "subscribe" ? fallback : undefined;
  return {
    type: "subscribe",
    theme,
    title: row.title,
    emailLabel: row.emailLabel?.trim() || sub?.emailLabel || "Work Email *",
    emailPlaceholder: row.emailPlaceholder?.trim() || sub?.emailPlaceholder || "name@email.com",
    submitLabel: row.submitLabel?.trim() || sub?.submitLabel || "Submit",
    successMessage:
      row.successMessage?.trim() ||
      sub?.successMessage ||
      "Thanks for subscribing. We'll be in touch soon.",
  };
}

async function fetchContactFromCms(): Promise<ContactContent | null> {
  const payload = await getPayloadClient();
  const fallback = staticContactContent();

  const doc = (await payload.findGlobal({
    slug: "contact-page",
    depth: 1,
  })) as unknown as ContactPageDoc;

  // Nothing seeded yet: keep the existing site content.
  if (!doc.mapTitle && !doc.formSubtitle && !doc.waysTitle) return null;

  const formTitle = cleanList(doc.formTitle);
  const formBullets = cleanList(doc.formBullets);
  const helpOptions = cleanList(doc.formHelpOptions);
  const cards = (doc.waysCards ?? [])
    .map((row, index) => mapCard(row, fallback.ways.cards[index]))
    .filter((card): card is ContactWayCard => Boolean(card));

  return {
    form: {
      title: formTitle.length ? formTitle : fallback.form.title,
      subtitle: doc.formSubtitle?.trim() || fallback.form.subtitle,
      bullets: formBullets.length ? formBullets : fallback.form.bullets,
      trusted: doc.formTrusted?.trim() || fallback.form.trusted,
      logoStripe: fallback.form.logoStripe,
      helpOptions: helpOptions.length ? helpOptions : fallback.form.helpOptions,
      successMessage: doc.formSuccessMessage?.trim() || fallback.form.successMessage,
    },
    map: {
      eyebrow: doc.mapEyebrow?.trim() || fallback.map.eyebrow,
      title: doc.mapTitle?.trim() || fallback.map.title,
      directionsLabel: doc.mapDirectionsLabel?.trim() || fallback.map.directionsLabel,
      iframeTitle: doc.mapIframeTitle?.trim() || fallback.map.iframeTitle,
      embedUrl: doc.mapEmbedUrl?.trim() || fallback.map.embedUrl,
    },
    promo: {
      eyebrow: doc.promoEyebrow?.trim() || fallback.promo.eyebrow,
      title: doc.promoTitle?.trim() || fallback.promo.title,
      emailLabel: doc.promoEmailLabel?.trim() || fallback.promo.emailLabel,
      emailPlaceholder: doc.promoEmailPlaceholder?.trim() || fallback.promo.emailPlaceholder,
      submitLabel: doc.promoSubmitLabel?.trim() || fallback.promo.submitLabel,
      submittingLabel: fallback.promo.submittingLabel,
      successMessage: doc.promoSuccessMessage?.trim() || fallback.promo.successMessage,
      image: mediaToImage(doc.promoImage, fallback.promo.image),
      assetUrl: doc.promoAssetUrl?.trim() || fallback.promo.assetUrl,
    },
    ways: {
      eyebrow: doc.waysEyebrow?.trim() || fallback.ways.eyebrow,
      title: doc.waysTitle?.trim() || fallback.ways.title,
      cards: cards.length ? cards : fallback.ways.cards,
    },
  };
}

const loadCachedContact = unstable_cache(fetchContactFromCms, ["cms-contact", CMS_CACHE_VERSION], {
  tags: [CMS_TAGS.contact, CMS_TAGS.media],
  revalidate: false,
});

export async function getContactContent(): Promise<ContactContent> {
  return resolveContent("contact", loadCachedContact, staticContactContent());
}
