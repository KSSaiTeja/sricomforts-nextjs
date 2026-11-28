import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateShared } from "@/cms/revalidate";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "Testimonial", plural: "Testimonials" },
  admin: {
    group: "Shared sections",
    useAsTitle: "name",
    defaultColumns: ["name", "company", "rating", "order"],
    description: "Client testimonials shown on the home page and /about.",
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
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "50%" } },
        { name: "role", type: "text", required: true, admin: { width: "50%" } },
      ],
    },
    { name: "company", type: "text", required: true },
    { name: "badge", type: "text", label: "Tag (e.g. Healthcare · AMC)" },
    { name: "headline", type: "text", required: true },
    { name: "body", type: "textarea", label: "Testimonial text", required: true },
    {
      name: "rating",
      type: "number",
      min: 1,
      max: 5,
      defaultValue: 5,
      required: true,
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Photo (optional)",
    },
    {
      name: "document",
      type: "upload",
      relationTo: "media",
      label: "Letter or certificate image (optional)",
      admin: { description: "Shown as a link under the testimonial." },
    },
    { name: "documentLabel", type: "text", label: "Link label (e.g. Official Letter)" },
    {
      name: "order",
      type: "number",
      defaultValue: 100,
      admin: { position: "sidebar", description: "Lower numbers appear first." },
    },
  ],
};
