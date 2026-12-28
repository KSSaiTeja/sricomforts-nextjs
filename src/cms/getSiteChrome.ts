import { unstable_cache } from "next/cache";

import { getPayloadClient } from "./getPayloadClient";
import {
  mapFooterDoc,
  mapNavigationDoc,
  mapSiteSettingsDoc,
  staticSiteChrome,
} from "./mapSiteChrome";
import { getCmsMode, shouldPreferCms, shouldQueryCms } from "./mode";
import { CMS_CACHE_VERSION, CMS_TAGS } from "./tags";
import type { SiteChromeData } from "./types";

async function fetchSiteChromeFromCms(): Promise<Partial<SiteChromeData> | null> {
  try {
    const payload = await getPayloadClient();
    const [navigation, siteSettings, footer] = await Promise.all([
      payload.findGlobal({ slug: "navigation", depth: 0 }),
      payload.findGlobal({ slug: "site-settings", depth: 0 }),
      payload.findGlobal({ slug: "footer", depth: 0 }),
    ]);

    const mappedNav = mapNavigationDoc(navigation);
    const mappedContact = mapSiteSettingsDoc(siteSettings);
    const mappedFooter = mapFooterDoc(footer);

    if (!mappedNav && !mappedContact && !mappedFooter) return null;

    return {
      navigation: mappedNav ?? undefined,
      siteContact: mappedContact ?? undefined,
      footerSection: mappedFooter?.footer,
      offices: mappedFooter?.offices,
      source: "cms",
    };
  } catch (error) {
    console.error("[cms] Failed to load site chrome from Payload:", error);
    return null;
  }
}

const getCachedCmsChrome = unstable_cache(
  async () => fetchSiteChromeFromCms(),
  ["cms-site-chrome", CMS_CACHE_VERSION],
  {
    tags: [
      CMS_TAGS.siteChrome,
      CMS_TAGS.navigation,
      CMS_TAGS.footer,
      CMS_TAGS.siteSettings,
    ],
    revalidate: false,
  },
);

/**
 * Header / footer / offices for the marketing site.
 * `CMS_MODE=static` (default) never hits the DB.
 */
export async function getSiteChrome(): Promise<SiteChromeData> {
  const mode = getCmsMode();
  const fallback = staticSiteChrome();

  if (!shouldQueryCms(mode)) {
    return fallback;
  }

  const cms = await getCachedCmsChrome();
  if (!cms || !shouldPreferCms(mode)) {
    if (mode === "shadow") {
      console.info("[cms:shadow] site chrome falling back to static data");
    }
    return fallback;
  }

  const merged: SiteChromeData = {
    navigation: cms.navigation ?? fallback.navigation,
    siteContact: cms.siteContact ?? fallback.siteContact,
    footerSection: cms.footerSection ?? fallback.footerSection,
    offices: cms.offices ?? fallback.offices,
    source: cms.navigation || cms.siteContact || cms.footerSection ? "cms" : "static",
  };

  if (mode === "shadow") {
    console.info(`[cms:shadow] site chrome source=${merged.source}`);
  }

  return merged;
}
