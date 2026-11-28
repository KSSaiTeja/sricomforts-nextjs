import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { slugField } from "@/cms/fields/slugField";
import { revalidateBlog } from "@/cms/revalidate";

export const BlogCategories: CollectionConfig = {
  slug: "blog-categories",
  labels: {
    singular: "Blog category",
    plural: "Blog categories",
  },
  admin: {
    group: "Blog",
    useAsTitle: "label",
    defaultColumns: ["label", "slug", "order"],
    description: "Topics used to filter blog articles.",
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
        await revalidateBlog();
      },
    ],
    afterDelete: [
      async () => {
        await revalidateBlog();
      },
    ],
  },
  fields: [
    {
      name: "label",
      type: "text",
      label: "Name",
      required: true,
    },
    slugField("label"),
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        position: "sidebar",
        description: "Lower numbers appear first in the topic menu.",
      },
    },
  ],
};
