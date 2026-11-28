import type { CollectionConfig, Field } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import {
  fixedSlugField,
  imageField,
  metaFields,
  pageNameField,
  textListField,
} from "@/cms/fields/pageFields";
import { revalidateServices } from "@/cms/revalidate";

const featureFields: Field[] = [
  { name: "label", type: "text", required: true },
  { name: "title", type: "text", required: true },
  { name: "description", type: "textarea", required: true },
  imageField("image", "Image"),
  {
    type: "row",
    fields: [
      { name: "ctaLabel", type: "text", label: "Button label", admin: { width: "50%" } },
      { name: "ctaHref", type: "text", label: "Button link", admin: { width: "50%" } },
    ],
  },
];

export const ServicePages: CollectionConfig = {
  slug: "service-pages",
  labels: { singular: "Service page", plural: "Service pages" },
  admin: {
    group: "Services",
    useAsTitle: "pageName",
    defaultColumns: ["pageName", "slug", "updatedAt"],
    description:
      "The three service pages (How we work, AMC plans, Service request). Edit the copy and images; the layout is fixed.",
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
        await revalidateServices();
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
            {
              name: "darkIntro",
              type: "group",
              label: "Dark intro band",
              fields: [
                { name: "title", type: "text", required: true },
                textListField("paragraphs", "Paragraphs"),
              ],
            },
            { name: "breakdownTitle", type: "text", label: "Process heading", required: true },
          ],
        },
        {
          label: "Feature grid",
          fields: [
            {
              name: "features",
              type: "array",
              label: "Features",
              labels: { singular: "Feature", plural: "Features" },
              minRows: 1,
              fields: featureFields,
            },
          ],
        },
        {
          label: "Process carousel",
          fields: [
            { name: "carouselLabel", type: "text", label: "Small label" },
            { name: "carouselTitle", type: "text", label: "Title", required: true },
            { name: "carouselCopy", type: "textarea", label: "Intro text" },
            {
              name: "carouselItems",
              type: "array",
              label: "Slides",
              labels: { singular: "Slide", plural: "Slides" },
              minRows: 1,
              fields: [
                { name: "tabLabel", type: "text", label: "Tab name", required: true },
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", required: true },
                imageField("image", "Image"),
              ],
            },
          ],
        },
        {
          label: "Value",
          fields: [
            { name: "valueTitle", type: "text", label: "Heading", required: true },
            {
              name: "valueCards",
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
  ],
};
