import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { slugField } from "@/cms/fields/slugField";
import { revalidateBlog } from "@/cms/revalidate";

export const BlogPosts: CollectionConfig = {
  slug: "blog-posts",
  labels: {
    singular: "Blog article",
    plural: "Blog articles",
  },
  admin: {
    group: "Blog",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedDate", "updatedAt"],
    description: "Articles shown on /blog. Saving publishes to the website.",
  },
  access: {
    read: anyone,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  defaultSort: "-publishedDate",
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
      name: "title",
      type: "text",
      required: true,
    },
    slugField("title"),
    {
      name: "category",
      type: "relationship",
      relationTo: "blog-categories",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "publishedDate",
      type: "date",
      label: "Publish date",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" },
        description: "Shown on the article and used for sorting.",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      admin: {
        description: "Short summary shown on blog cards and in search results.",
      },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: {
        description: "Wide image shown on the card and at the top of the article.",
      },
    },
    {
      name: "body",
      type: "richText",
      required: true,
      admin: {
        description:
          "Article text. Use headings, lists and links as needed. Saving publishes to the website.",
      },
    },
    {
      name: "seoDescription",
      type: "textarea",
      label: "SEO description (optional)",
      admin: {
        description: "Overrides the excerpt in Google results. Aim for under 160 characters.",
      },
    },
  ],
};
