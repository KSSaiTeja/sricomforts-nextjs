import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateShared } from "@/cms/revalidate";
import { AWARD_CATEGORIES } from "@/data/awards";

export const Awards: CollectionConfig = {
  slug: "awards",
  labels: { singular: "Award", plural: "Awards" },
  admin: {
    group: "Shared sections",
    useAsTitle: "title",
    defaultColumns: ["title", "year", "category", "order"],
    description: "Awards and recognitions shown on the home page and /about.",
  },
  access: {
    read: anyone,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  defaultSort: "order",
  versions: { maxPerDoc: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateShared();
      },
    ],
    afterDelete: [
      async () => {
        await revalidateShared();
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "year", type: "text", required: true, admin: { width: "30%" } },
        {
          name: "category",
          type: "select",
          required: true,
          defaultValue: "All India Awards",
          options: [...AWARD_CATEGORIES],
          admin: { width: "70%" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "presenter", type: "text", required: true, admin: { width: "50%" } },
        { name: "event", type: "text", required: true, admin: { width: "50%" } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "scope", type: "text", required: true, admin: { width: "50%" } },
        { name: "recipient", type: "text", required: true, admin: { width: "50%" } },
      ],
    },
    { name: "citation", type: "text", required: true },
    { name: "description", type: "textarea", required: true },
    {
      name: "image",
      type: "group",
      label: "Award photo",
      fields: [
        { name: "media", type: "upload", relationTo: "media", label: "Image file", required: true },
        { name: "alt", type: "text", label: "Alt text" },
      ],
    },
    {
      name: "order",
      type: "number",
      defaultValue: 100,
      admin: { position: "sidebar", description: "Lower numbers appear first." },
    },
  ],
};
