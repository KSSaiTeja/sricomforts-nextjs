import type { TextField } from "payload";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * URL slug. Auto-generated from `sourceField` when left empty, always normalised.
 */
export function slugField(sourceField: string): TextField {
  return {
    name: "slug",
    type: "text",
    required: true,
    unique: true,
    index: true,
    admin: {
      position: "sidebar",
      description:
        "Used in the page URL. Leave empty to generate it from the title. Changing it breaks old links.",
    },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          const source =
            typeof value === "string" && value.trim()
              ? value
              : String(data?.[sourceField] ?? "");
          return slugify(source);
        },
      ],
    },
  };
}
