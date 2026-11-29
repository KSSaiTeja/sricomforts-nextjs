import type { CollectionConfig, Field, TextFieldSingleValidation } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { imageField } from "@/cms/fields/pageFields";
import { revalidateHome } from "@/cms/revalidate";
import { productCategoryOptions } from "@/data/productCatalog";

/** A fresh copy per use: Payload sanitizes field configs in place, so they must not be shared. */
const specFields = (): Field[] => [
  {
    type: "row",
    fields: [
      {
        name: "label",
        type: "text",
        required: true,
        admin: { width: "50%", description: "e.g. Capacity" },
      },
      {
        name: "value",
        type: "text",
        required: true,
        admin: { width: "50%", description: "e.g. 6–80 HP" },
      },
    ],
  },
];

export const Products: CollectionConfig = {
  slug: "products",
  labels: { singular: "Product", plural: "Products" },
  admin: {
    group: "Home",
    useAsTitle: "name",
    defaultColumns: ["name", "categories", "isNewLaunch", "order"],
    description:
      "Products in the home page catalog. Add, edit, reorder or delete them here. The section heading and button labels are under “Home page”.",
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
        await revalidateHome();
      },
    ],
    afterDelete: [
      async () => {
        await revalidateHome();
      },
    ],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "50%" } },
        {
          name: "tagline",
          type: "text",
          required: true,
          admin: { width: "50%", description: "One short line under the name." },
        },
      ],
    },
    imageField("image", "Product image"),
    {
      name: "categories",
      type: "select",
      hasMany: true,
      required: true,
      options: productCategoryOptions.map(({ id, label }) => ({ label, value: id })),
      admin: {
        description:
          "Which filter tabs list this product. The first one you pick sets the card colour.",
      },
    },
    {
      name: "isNewLaunch",
      type: "checkbox",
      label: "Mark as a new launch",
      defaultValue: false,
      admin: {
        description: "Shows a “New launch” badge and lists the product under the New Launches tab.",
      },
    },
    {
      name: "href",
      type: "text",
      label: "“View Product” link",
      required: true,
      admin: {
        description: "Where the button goes, e.g. /solutions/commercial or a full https:// link.",
      },
    },
    {
      name: "hasShopLink",
      type: "checkbox",
      label: "Add a “Shop Now” button",
      defaultValue: false,
      admin: { description: "Turn on only if this product can be bought online." },
    },
    {
      name: "shopHref",
      type: "text",
      label: "Shop link",
      admin: {
        description: "The full web address of the product in the online shop.",
        condition: (_data, siblingData) => Boolean(siblingData?.hasShopLink),
      },
      validate: ((value, { siblingData }) => {
        if (!(siblingData as { hasShopLink?: boolean } | undefined)?.hasShopLink) return true;
        const link = value?.trim();
        if (!link) return "Enter the shop link, or turn off “Add a Shop Now button”.";
        if (!/^https?:\/\//i.test(link)) return "Start the link with https://";
        return true;
      }) as TextFieldSingleValidation,
    },
    {
      name: "specs",
      type: "array",
      label: "Key facts",
      minRows: 1,
      maxRows: 6,
      admin: {
        description:
          "Short facts shown on the product card. The first one is shown largest.",
      },
      fields: specFields(),
    },
    {
      name: "variants",
      type: "array",
      label: "Variants (optional)",
      admin: {
        description:
          "Use when a product comes in several types, e.g. four-way and two-way cassettes. Visitors can flip between them. Leave empty for a single product.",
      },
      fields: [
        { name: "name", type: "text", required: true },
        imageField("image", "Variant image"),
        {
          name: "tagline",
          type: "text",
          admin: { description: "Optional. Leave empty to use the product line." },
        },
        {
          name: "specs",
          type: "array",
          label: "Key facts",
          maxRows: 6,
          admin: {
            description: "Optional. Leave empty to use the product's key facts.",
          },
          fields: specFields(),
        },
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
