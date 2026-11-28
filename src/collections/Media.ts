import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { CMS_TAGS } from "@/cms/tags";
import { revalidateCmsTags } from "@/cms/revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  labels: {
    singular: "Image",
    plural: "Media Library",
  },
  admin: {
    group: "Content",
    description: "Images used across website sections. Alt text is required.",
  },
  access: {
    read: anyone,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  hooks: {
    afterChange: [
      async () => {
        await revalidateCmsTags(CMS_TAGS.media);
      },
    ],
    afterDelete: [
      async () => {
        await revalidateCmsTags(CMS_TAGS.media);
      },
    ],
  },
  upload: {
    mimeTypes: ["image/*"],
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
      },
      {
        name: "card",
        width: 768,
        position: "centre",
      },
      {
        name: "hero",
        width: 1920,
        position: "centre",
      },
    ],
    adminThumbnail: "thumbnail",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Alt text",
      required: true,
      admin: {
        description: "Describe the image for accessibility and SEO.",
      },
    },
  ],
};
