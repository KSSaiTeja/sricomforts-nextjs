import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateCareers } from "@/cms/revalidate";

export const Jobs: CollectionConfig = {
  slug: "jobs",
  labels: {
    singular: "Job opening",
    plural: "Job openings",
  },
  admin: {
    group: "Careers",
    useAsTitle: "title",
    defaultColumns: ["title", "department", "location", "isOpen", "order"],
    description:
      "Roles shown on the Careers page. Applicants fill an on-page form that opens their email app.",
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
        await revalidateCareers();
      },
    ],
    afterDelete: [
      async () => {
        await revalidateCareers();
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "department",
          type: "text",
          required: true,
          admin: { description: "e.g. Engineering, Service, Sales", width: "50%" },
        },
        {
          name: "employmentType",
          type: "select",
          label: "Employment type",
          required: true,
          defaultValue: "Full-time",
          options: ["Full-time", "Part-time", "Contract", "Internship"],
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "location",
      type: "text",
      required: true,
      admin: { description: "e.g. Hyderabad (Onsite) or Remote / Hybrid" },
    },
    {
      name: "description",
      type: "textarea",
      label: "Short description (optional)",
      admin: { description: "Shown to applicants in the application form." },
    },
    {
      name: "isOpen",
      type: "checkbox",
      label: "Show on website",
      defaultValue: true,
      admin: {
        position: "sidebar",
        description: "Untick to hide this role without deleting it.",
      },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 10,
      admin: {
        position: "sidebar",
        description: "Lower numbers appear first.",
      },
    },
  ],
};
