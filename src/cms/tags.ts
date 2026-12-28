/** Cache tags for Next.js on-demand revalidation after CMS saves. */
export const CMS_TAGS = {
  siteChrome: "cms:site-chrome",
  navigation: "cms:navigation",
  footer: "cms:footer",
  siteSettings: "cms:site-settings",
  media: "cms:media",
  blog: "cms:blog",
  careers: "cms:careers",
  contact: "cms:contact",
  services: "cms:services",
  solutions: "cms:solutions",
  about: "cms:about",
  home: "cms:home",
  shared: "cms:shared",
  seo: "cms:seo",
} as const;

export type CmsTag = (typeof CMS_TAGS)[keyof typeof CMS_TAGS];

/**
 * Part of every CMS `unstable_cache` key. Vercel keeps the data cache across
 * deployments, so without this a new deploy keeps serving entries built by old
 * code (e.g. stale media URLs). Each deployment fetches fresh once, then caches.
 */
export const CMS_CACHE_VERSION =
  process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "local";
