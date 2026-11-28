import type { CollectionConfig, Field } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import {
  fixedSlugField,
  imageField,
  metaFields,
  pageNameField,
  textListField,
} from "@/cms/fields/pageFields";
import { revalidateSolutions } from "@/cms/revalidate";

const gridItemFields: Field[] = [
  { name: "title", type: "text", required: true },
  { name: "description", type: "textarea", required: true },
  imageField("image", "Image"),
];

const gridSection = (name: string, label: string): Field => ({
  name,
  type: "group",
  label,
  fields: [
    { name: "label", type: "text", label: "Small label" },
    { name: "title", type: "text", required: true },
    {
      name: "items",
      type: "array",
      label: "Cards",
      labels: { singular: "Card", plural: "Cards" },
      minRows: 1,
      fields: gridItemFields,
    },
  ],
});

export const SolutionPages: CollectionConfig = {
  slug: "solution-pages",
  labels: { singular: "Solution page", plural: "Solution pages" },
  admin: {
    group: "Solutions",
    useAsTitle: "pageName",
    defaultColumns: ["pageName", "slug", "updatedAt"],
    description:
      "The six industry solution pages. Edit the copy and images; the layout is fixed.",
  },
  access: {
    read: anyone,
    // Pages are created by the seed only; editors edit, never add or remove.
    create: () => false,
    update: isAuthenticated,
    delete: () => false,
  },
  versions: { maxPerDoc: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateSolutions();
      },
    ],
  },
  fields: [
    pageNameField,
    fixedSlugField,
    {
      type: "tabs",
      tabs: [
        {
          label: "Intro",
          fields: [
            metaFields,
            {
              name: "hero",
              type: "group",
              label: "Hero (top of page)",
              fields: [
                { name: "label", type: "text", label: "Small label" },
                { name: "title", type: "text", required: true },
                textListField("paragraphs", "Paragraphs"),
              ],
            },
          ],
        },
        {
          label: "Problem",
          fields: [gridSection("problem", "The problem")],
        },
        {
          label: "Solution",
          fields: [
            {
              name: "solutionIntro",
              type: "group",
              label: "Solution intro",
              fields: [
                { name: "label", type: "text", label: "Small label" },
                { name: "title", type: "text", required: true },
              ],
            },
            {
              name: "value",
              type: "group",
              label: "Value cards",
              fields: [
                { name: "title", type: "textarea", label: "Heading", required: true },
                {
                  name: "cards",
                  type: "array",
                  label: "Cards",
                  labels: { singular: "Card", plural: "Cards" },
                  minRows: 1,
                  fields: [
                    { name: "title", type: "text", required: true },
                    { name: "copy", type: "textarea", required: true },
                    imageField("image", "Image"),
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Features",
          fields: [
            {
              name: "features",
              type: "group",
              label: "Features carousel",
              fields: [
                { name: "title", type: "text", required: true },
                {
                  name: "items",
                  type: "array",
                  label: "Slides",
                  labels: { singular: "Slide", plural: "Slides" },
                  minRows: 1,
                  fields: [
                    ...gridItemFields,
                    {
                      name: "metrics",
                      type: "array",
                      label: "Highlight number (optional)",
                      labels: { singular: "Number", plural: "Numbers" },
                      maxRows: 2,
                      fields: [
                        {
                          type: "row",
                          fields: [
                            {
                              name: "value",
                              type: "text",
                              required: true,
                              admin: { description: "e.g. 24hr", width: "50%" },
                            },
                            {
                              name: "label",
                              type: "text",
                              required: true,
                              admin: { description: "e.g. Response Guarantee", width: "50%" },
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Use cases",
          fields: [gridSection("useCases", "Use cases")],
        },
        {
          label: "Case study",
          fields: [
            {
              name: "caseStudy",
              type: "group",
              label: "Case study",
              fields: [
                { name: "label", type: "text", label: "Small label" },
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", required: true },
                { name: "quote", type: "textarea", required: true },
                {
                  name: "stats",
                  type: "array",
                  label: "Stats",
                  labels: { singular: "Stat", plural: "Stats" },
                  maxRows: 4,
                  fields: [
                    {
                      type: "row",
                      fields: [
                        { name: "value", type: "text", required: true, admin: { width: "50%" } },
                        { name: "label", type: "text", required: true, admin: { width: "50%" } },
                      ],
                    },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "ctaLabel", type: "text", label: "Button label", admin: { width: "50%" } },
                    { name: "ctaHref", type: "text", label: "Button link", admin: { width: "50%" } },
                  ],
                },
                imageField("logo", "Client logo"),
              ],
            },
          ],
        },
      ],
    },
  ],
};
