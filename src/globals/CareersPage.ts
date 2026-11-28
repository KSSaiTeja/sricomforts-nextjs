import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateCareers } from "@/cms/revalidate";

export const CareersPage: GlobalConfig = {
  slug: "careers-page",
  label: "Careers page",
  admin: {
    group: "Careers",
    description:
      "Copy, image and application settings for /career. Job openings are managed under Job openings.",
  },
  access: {
    read: anyone,
    update: isAuthenticated,
  },
  versions: { max: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateCareers();
      },
    ],
  },
  fields: [
    {
      name: "heroImage",
      type: "upload",
      relationTo: "media",
      label: "Hero image",
      admin: { description: "Full-width image at the top of the page." },
    },
    {
      type: "collapsible",
      label: "Culture section",
      admin: { initCollapsed: false },
      fields: [
        {
          name: "cultureLabel",
          type: "text",
          label: "Small label",
          required: true,
          defaultValue: "Our Culture",
        },
        {
          name: "headlineLead",
          type: "text",
          label: "Headline — start",
          required: true,
          admin: { description: "Plain text before the highlighted words." },
        },
        {
          name: "headlineStrong",
          type: "text",
          label: "Headline — highlighted words",
          admin: { description: "Shown in bold. Keep the leading space if needed." },
        },
        {
          name: "headlineTail",
          type: "text",
          label: "Headline — second line",
        },
        {
          name: "paragraphs",
          type: "array",
          labels: { singular: "Paragraph", plural: "Paragraphs" },
          minRows: 1,
          fields: [
            {
              name: "text",
              type: "textarea",
              required: true,
            },
          ],
        },
      ],
    },
    {
      type: "collapsible",
      label: "Job board",
      admin: { initCollapsed: false },
      fields: [
        {
          name: "jobBoardHeading",
          type: "text",
          label: "Heading",
          required: true,
        },
        {
          name: "locations",
          type: "array",
          label: "Location filters",
          labels: { singular: "Location", plural: "Locations" },
          admin: {
            description:
              "Filter chips, in this order. Locations used by an open job but missing here are added automatically.",
          },
          fields: [{ name: "label", type: "text", required: true }],
        },
        {
          name: "departments",
          type: "array",
          label: "Department filters",
          labels: { singular: "Department", plural: "Departments" },
          admin: {
            description:
              "Filter chips, in this order. Departments used by an open job but missing here are added automatically.",
          },
          fields: [{ name: "label", type: "text", required: true }],
        },
      ],
    },
    {
      type: "collapsible",
      label: "Application form",
      admin: { initCollapsed: false },
      fields: [
        {
          name: "applyEmail",
          type: "email",
          label: "Send applications to",
          required: true,
          admin: {
            description:
              "Clicking Submit opens the applicant's email app with the details pre-filled for this address. No CVs are stored on the site.",
          },
        },
        {
          name: "applyIntro",
          type: "textarea",
          label: "Form intro text",
        },
      ],
    },
  ],
};
