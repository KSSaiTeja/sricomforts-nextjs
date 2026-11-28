import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { linkFields } from "@/cms/fields/linkFields";
import { revalidateSiteChrome } from "@/cms/revalidate";

export const Navigation: GlobalConfig = {
  slug: "navigation",
  label: "Navigation",
  admin: {
    group: "Site settings",
    description:
      "Header menu. Save publishes to the website when CMS_MODE is cms/shadow.",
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
      name: "items",
      type: "array",
      labels: { singular: "Menu item", plural: "Menu items" },
      admin: {
        initCollapsed: false,
      },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "href",
          type: "text",
          admin: {
            description:
              "Optional. Use for a direct link with no dropdown sections.",
          },
        },
        {
          name: "sections",
          type: "array",
          labels: { singular: "Section", plural: "Dropdown sections" },
          admin: {
            description: "Leave empty if this item is a direct link.",
          },
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "links",
              type: "array",
              required: true,
              minRows: 1,
              fields: linkFields,
            },
          ],
        },
      ],
    },
  ],
};
