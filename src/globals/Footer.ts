import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { linkFields } from "@/cms/fields/linkFields";
import { revalidateSiteChrome } from "@/cms/revalidate";

export const Footer: GlobalConfig = {
  slug: "footer",
  label: "Footer",
  admin: {
    group: "Site settings",
    description:
      "Footer title, link columns, offices, social links, and copyright.",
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
      type: "tabs",
      tabs: [
        {
          label: "Header",
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "cta",
              type: "group",
              fields: linkFields,
            },
            {
              name: "credentials",
              type: "array",
              labels: { singular: "Credential line", plural: "Credentials" },
              fields: [
                {
                  name: "line",
                  type: "text",
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: "Link columns",
          fields: [
            {
              name: "technologyLinks",
              type: "array",
              label: "Solutions links",
              fields: linkFields,
            },
            {
              name: "serviceLinks",
              type: "array",
              label: "Services links",
              fields: linkFields,
            },
            {
              name: "companyLinks",
              type: "array",
              label: "Company links",
              fields: linkFields,
            },
          ],
        },
        {
          label: "Contact & social",
          fields: [
            {
              name: "contact",
              type: "group",
              fields: [
                {
                  name: "label",
                  type: "text",
                  required: true,
                },
                {
                  name: "href",
                  type: "text",
                  required: true,
                },
                {
                  name: "phone",
                  type: "text",
                  required: true,
                },
                {
                  name: "phoneHref",
                  type: "text",
                  required: true,
                },
                {
                  name: "text",
                  type: "textarea",
                  required: true,
                },
              ],
            },
            {
              name: "networks",
              type: "array",
              labels: { singular: "Social link", plural: "Social links" },
              fields: [
                {
                  name: "label",
                  type: "text",
                  required: true,
                },
                {
                  name: "href",
                  type: "text",
                  required: true,
                },
                {
                  name: "network",
                  type: "select",
                  required: true,
                  options: [
                    { label: "Facebook", value: "facebook" },
                    { label: "Twitter / X", value: "twitter" },
                    { label: "Instagram", value: "instagram" },
                    { label: "LinkedIn", value: "linkedin" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Offices",
          fields: [
            {
              name: "offices",
              type: "array",
              labels: { singular: "Office", plural: "Offices" },
              fields: [
                {
                  name: "officeId",
                  type: "text",
                  label: "Stable ID",
                  required: true,
                  admin: {
                    description: "e.g. admin-tarnaka (used as React key)",
                  },
                },
                {
                  name: "title",
                  type: "text",
                  required: true,
                },
                {
                  name: "address",
                  type: "textarea",
                  required: true,
                },
                {
                  name: "mapsUrl",
                  type: "text",
                  label: "Google Maps URL",
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: "Legal",
          fields: [
            {
              name: "copyright",
              type: "text",
              required: true,
            },
            {
              name: "creditsByline",
              type: "text",
            },
            {
              name: "creditsHref",
              type: "text",
            },
          ],
        },
      ],
    },
  ],
};
