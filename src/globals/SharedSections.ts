import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { imageField } from "@/cms/fields/pageFields";
import { revalidateShared } from "@/cms/revalidate";

export const SharedSections: GlobalConfig = {
  slug: "shared-sections",
  label: "Shared sections",
  admin: {
    group: "Shared sections",
    description:
      "Sections that appear on both the home page and /about: key numbers, testimonials heading, experience and awards headings. Individual testimonials and awards are separate lists.",
  },
  access: { read: anyone, update: isAuthenticated },
  versions: { max: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateShared();
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Key numbers",
          fields: [
            {
              name: "stats",
              type: "array",
              label: "Number cards",
              admin: { description: "The five cards in the “at a glance” section." },
              fields: [
                { name: "title", type: "text", label: "Big text (e.g. 280+)", required: true },
                { name: "accent", type: "text", label: "Small text next to it" },
                { name: "body", type: "text", label: "Description", required: true },
              ],
            },
          ],
        },
        {
          label: "Testimonials heading",
          fields: [
            { name: "testimonialsLabel", type: "text", label: "Small label" },
            { name: "testimonialsTitle", type: "text", label: "Title", required: true },
            { name: "testimonialsSubtitle", type: "textarea", label: "Intro text" },
            { name: "testimonialsCtaPrompt", type: "text", label: "Call-to-action line" },
            {
              type: "row",
              fields: [
                { name: "testimonialsCtaLabel", type: "text", label: "Button label" },
                { name: "testimonialsCtaHref", type: "text", label: "Button link" },
              ],
            },
          ],
        },
        {
          label: "Experience",
          fields: [
            {
              type: "row",
              fields: [
                { name: "experienceYears", type: "text", label: "Years (e.g. 25)", required: true },
                { name: "experienceYearsLabel", type: "text", label: "Years label" },
              ],
            },
            imageField("experienceImage", "Experience image"),
            {
              type: "row",
              fields: [
                { name: "experienceTitleLead", type: "text", label: "Title: first part" },
                { name: "experienceTitleAccent", type: "text", label: "Title: accent part" },
              ],
            },
            { name: "experienceBody", type: "textarea", label: "Text" },
            {
              name: "experienceStats",
              type: "array",
              label: "Small stats",
              fields: [
                { name: "value", type: "text", required: true },
                { name: "label", type: "text", required: true },
              ],
            },
          ],
        },
        {
          label: "Awards heading",
          fields: [
            { name: "awardsLabel", type: "text", label: "Small label" },
            {
              type: "row",
              fields: [
                { name: "awardsTitleLead", type: "text", label: "Title: start" },
                { name: "awardsTitleAccent", type: "text", label: "Title: accent" },
                { name: "awardsTitleTrail", type: "text", label: "Title: end" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
