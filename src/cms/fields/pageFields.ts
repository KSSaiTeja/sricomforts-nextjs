import type { Field } from "payload";

/** Image from the Media library with its own alt text (the same file can be reused with different alt). */
export function imageField(name = "image", label = "Image"): Field {
  return {
    name,
    type: "group",
    label,
    fields: [
      {
        name: "media",
        type: "upload",
        relationTo: "media",
        label: "Image file",
      },
      {
        name: "alt",
        type: "text",
        label: "Alt text",
        admin: { description: "Describes the image for accessibility and SEO." },
      },
    ],
  };
}

/** A repeating list of single text values. */
export function textListField(name: string, label: string, description?: string): Field {
  return {
    name,
    type: "array",
    label,
    admin: description ? { description } : undefined,
    fields: [{ name: "text", type: "textarea", required: true }],
  };
}

export const metaFields: Field = {
  name: "meta",
  type: "group",
  label: "Search & browser title",
  fields: [
    {
      name: "title",
      type: "text",
      label: "Page title",
      admin: { description: "Shown in the browser tab and Google results." },
    },
    {
      name: "description",
      type: "textarea",
      label: "Search description",
      admin: { description: "Aim for under 160 characters." },
    },
  ],
};

/** Fixed pages: editors change content but cannot add/remove pages or change URLs. */
export const pageNameField: Field = {
  name: "pageName",
  type: "text",
  label: "Page name (admin only)",
  required: true,
  admin: { description: "Only used to find this page in the admin." },
};

export const fixedSlugField: Field = {
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: {
    position: "sidebar",
    readOnly: true,
    description: "Page URL. Fixed.",
  },
};
