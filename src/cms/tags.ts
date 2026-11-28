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
