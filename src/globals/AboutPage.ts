import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { imageField, textListField } from "@/cms/fields/pageFields";
import { revalidateAbout } from "@/cms/revalidate";

export const AboutPage: GlobalConfig = {
  slug: "about-page",
  label: "About page",
  admin: {
    group: "About",
    description:
      "Copy and images on /about. Team members are under “Team members”. Numbers, testimonials and awards are under “Shared sections”. The hero video stays in code.",
  },
  access: { read: anyone, update: isAuthenticated },
  versions: { max: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateAbout();
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Hero",
          fields: [
            { name: "heroTag", type: "text", label: "Small label", required: true },
            {
              type: "row",
              fields: [
                { name: "heroTitleLead", type: "text", label: "Title: first word", required: true },
                { name: "heroTitleMid", type: "text", label: "Title: middle word", required: true },
                {
                  name: "heroTitleHighlight",
                  type: "text",
                  label: "Title: highlighted word",
                  required: true,
                },
              ],
            },
            { name: "heroBody", type: "textarea", label: "Intro text", required: true },
            imageField("heroPoster", "Video poster image"),
          ],
        },
        {
          label: "Our work",
          fields: [
            {
              name: "workItems",
              type: "array",
              label: "Feature blocks",
              admin: { description: "Shown in order, image on alternating sides." },
              fields: [
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", required: true },
                imageField("image", "Image"),
              ],
            },
          ],
        },
        {
          label: "Story & values",
          fields: [
            { name: "storyLabel", type: "text", label: "Small label", required: true },
            {
              type: "row",
              fields: [
                { name: "storyTitle", type: "text", label: "Title", required: true },
                { name: "storyTitleAccent", type: "text", label: "Title (accent line)" },
              ],
            },
            { name: "storyLead", type: "textarea", label: "Lead paragraph", required: true },
            textListField("storyParagraphs", "Story paragraphs"),
            { name: "valuesLabel", type: "text", label: "Values label" },
            {
              name: "values",
              type: "array",
              label: "Values",
              fields: [
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", required: true },
              ],
            },
          ],
        },
        {
          label: "Team section",
          fields: [
            { name: "teamLabel", type: "text", label: "Small label" },
            {
              name: "teamTitle",
              type: "textarea",
              label: "Headline",
              admin: {
                description:
                  "One row per line. Wrap words in **double asterisks** to emphasise them, e.g. **Powered** by.",
              },
            },
            textListField(
              "teamIntro",
              "Intro paragraph lines",
              "Each line is shown on its own row.",
            ),
            {
              name: "divisions",
              type: "array",
              label: "Divisions",
              admin: {
                description:
                  "Headings for each team group. Reorder rows to change the page order. Members are assigned to a division in “Team members”.",
              },
              fields: [
                {
                  name: "division",
                  type: "select",
                  required: true,
                  options: [
                    { label: "Executive", value: "executive" },
                    { label: "Projects & Engineering", value: "projects" },
                    { label: "Service", value: "service" },
                    { label: "Sales", value: "sales" },
                    { label: "Operations", value: "operations" },
                  ],
                },
                { name: "tierNumber", type: "text", label: "Tag (e.g. Division 01)" },
                { name: "tierName", type: "text", label: "Name", required: true },
                { name: "title", type: "text", label: "Heading" },
                { name: "tagline", type: "textarea", label: "Description" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
