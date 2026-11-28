import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateSiteChrome } from "@/cms/revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  admin: {
    group: "Site settings",
    description: "Phone CTAs and shared contact links used in the header.",
  },
  access: {
    read: anyone,
    update: isAuthenticated,
  },
  versions: {
    max: 25,
  },
  hooks: {
    afterChange: [
      async () => {
        await revalidateSiteChrome();
      },
    ],
  },
  fields: [
    {
      name: "phoneDisplay",
      type: "text",
      label: "Phone (display)",
      required: true,
      admin: {
        description: "Shown on buttons, e.g. +91 40 2700 1342",
      },
    },
    {
      name: "phoneHref",
      type: "text",
      label: "Phone (tel link)",
      required: true,
      admin: {
        description: "tel:+914027001342",
      },
    },
    {
      name: "contactHref",
      type: "text",
      label: "Contact page path",
      required: true,
      defaultValue: "/contact",
    },
    {
      name: "serviceRequestHref",
      type: "text",
      label: "Service request path",
      required: true,
      defaultValue: "/services/service-request",
    },
  ],
};
