import type { Field, GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateContact } from "@/cms/revalidate";

const textList = (name: string, label: string, description?: string): Field => ({
  name,
  type: "array",
  label,
  admin: description ? { description } : undefined,
  fields: [{ name: "text", type: "text", required: true }],
});

export const ContactPage: GlobalConfig = {
  slug: "contact-page",
  label: "Contact page",
  admin: {
    group: "Contact",
    description:
      "Copy shown on /contact. Phone, offices and social links are edited under Site settings and Footer.",
  },
  access: {
    read: anyone,
    update: isAuthenticated,
  },
  versions: { max: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateContact();
      },
    ],
  },
  fields: [
    {
      type: "collapsible",
      label: "Contact form section",
      admin: { initCollapsed: false },
      fields: [
        textList("formTitle", "Headline lines", "Each line is shown on its own row."),
        { name: "formSubtitle", type: "textarea", label: "Intro text", required: true },
        textList("formBullets", "Bullet points"),
        { name: "formTrusted", type: "text", label: "Trust line" },
        textList(
          "formHelpOptions",
          "“How can we help?” options",
          "Choices in the dropdown.",
        ),
        {
          name: "formSuccessMessage",
          type: "text",
          label: "Thank-you message",
          required: true,
        },
      ],
    },
    {
      type: "collapsible",
      label: "Map section",
      admin: { initCollapsed: true },
      fields: [
        { name: "mapEyebrow", type: "text", label: "Small label", required: true },
        { name: "mapTitle", type: "text", label: "Title", required: true },
        {
          name: "mapDirectionsLabel",
          type: "text",
          label: "Directions link label",
        },
        {
          name: "mapEmbedUrl",
          type: "text",
          label: "Google Maps embed URL",
          required: true,
          admin: {
            description:
              "The iframe src from Google Maps → Share → Embed a map. Office addresses come from the Footer settings.",
          },
        },
        {
          name: "mapIframeTitle",
          type: "text",
          label: "Map accessibility title",
          required: true,
        },
      ],
    },
    {
      type: "collapsible",
      label: "Download banner",
      admin: { initCollapsed: true },
      fields: [
        { name: "promoEyebrow", type: "text", label: "Small label", required: true },
        { name: "promoTitle", type: "text", label: "Title", required: true },
        { name: "promoEmailLabel", type: "text", label: "Email field label" },
        { name: "promoEmailPlaceholder", type: "text", label: "Email placeholder" },
        { name: "promoSubmitLabel", type: "text", label: "Button label" },
        { name: "promoSuccessMessage", type: "text", label: "Success message" },
        {
          name: "promoImage",
          type: "upload",
          relationTo: "media",
          label: "Banner image",
        },
        {
          name: "promoAssetUrl",
          type: "text",
          label: "Download file path",
          required: true,
          admin: {
            description: "Path of the file people receive, e.g. /docs/sri-comforts-product-overview.pdf",
          },
        },
      ],
    },
    {
      type: "collapsible",
      label: "“Other ways to connect” cards",
      admin: { initCollapsed: true },
      fields: [
        { name: "waysEyebrow", type: "text", label: "Small label", required: true },
        { name: "waysTitle", type: "text", label: "Title", required: true },
        {
          name: "waysCards",
          type: "array",
          label: "Cards",
          labels: { singular: "Card", plural: "Cards" },
          maxRows: 4,
          admin: {
            description:
              "Cards appear in this order. The call card always uses the phone number from Site settings.",
          },
          fields: [
            {
              name: "kind",
              type: "select",
              label: "Card type",
              required: true,
              defaultValue: "link",
              options: [
                { label: "Link", value: "link" },
                { label: "Call us", value: "action" },
                { label: "Newsletter sign-up", value: "subscribe" },
              ],
            },
            {
              name: "theme",
              type: "select",
              required: true,
              defaultValue: "light",
              options: ["light", "dark"],
            },
            { name: "title", type: "text", required: true },
            {
              name: "description",
              type: "textarea",
              admin: { condition: (_, sibling) => sibling?.kind !== "subscribe" },
            },
            {
              name: "icon",
              type: "select",
              defaultValue: "none",
              options: [
                { label: "None", value: "none" },
                { label: "Download", value: "download" },
                { label: "Phone", value: "phone" },
                { label: "AMC", value: "amc" },
              ],
              admin: { condition: (_, sibling) => sibling?.kind !== "subscribe" },
            },
            {
              name: "href",
              type: "text",
              label: "Link",
              admin: {
                description: "Page path or file path, e.g. /services/amc",
                condition: (_, sibling) => sibling?.kind === "link",
              },
            },
            {
              name: "openInNewTab",
              type: "checkbox",
              label: "Open in a new tab",
              defaultValue: false,
              admin: { condition: (_, sibling) => sibling?.kind === "link" },
            },
            {
              name: "ariaLabel",
              type: "text",
              label: "Accessibility label",
              admin: { condition: (_, sibling) => sibling?.kind === "action" },
            },
            {
              name: "emailLabel",
              type: "text",
              admin: { condition: (_, sibling) => sibling?.kind === "subscribe" },
            },
            {
              name: "emailPlaceholder",
              type: "text",
              admin: { condition: (_, sibling) => sibling?.kind === "subscribe" },
            },
            {
              name: "submitLabel",
              type: "text",
              admin: { condition: (_, sibling) => sibling?.kind === "subscribe" },
            },
            {
              name: "successMessage",
              type: "text",
              admin: { condition: (_, sibling) => sibling?.kind === "subscribe" },
            },
          ],
        },
      ],
    },
  ],
};
