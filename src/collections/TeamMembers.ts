import type { CollectionConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { textListField } from "@/cms/fields/pageFields";
import { revalidateAbout } from "@/cms/revalidate";

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  labels: { singular: "Team member", plural: "Team members" },
  admin: {
    group: "About",
    useAsTitle: "name",
    defaultColumns: ["name", "role", "division", "isLead", "order"],
    description: "People shown in the team section on /about, grouped by division.",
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
        await revalidateAbout();
      },
    ],
    afterDelete: [
      async () => {
        await revalidateAbout();
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "role", type: "text", required: true, admin: { width: "50%" } },
        {
          name: "badge",
          type: "text",
          label: "Badge (small tag on the card)",
          admin: { width: "50%" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "division",
          type: "select",
          required: true,
          defaultValue: "projects",
          options: [
            { label: "Executive", value: "executive" },
            { label: "Projects & Engineering", value: "projects" },
            { label: "Service", value: "service" },
            { label: "Sales", value: "sales" },
            { label: "Operations", value: "operations" },
          ],
          admin: { width: "50%" },
        },
        {
          name: "isLead",
          type: "checkbox",
          label: "Division head (highlighted card)",
          defaultValue: false,
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Photo",
      required: true,
    },
    textListField("bio", "Bio paragraphs"),
    {
      name: "order",
      type: "number",
      defaultValue: 100,
      admin: {
        position: "sidebar",
        description: "Lower numbers appear first within the division.",
      },
    },
  ],
};
