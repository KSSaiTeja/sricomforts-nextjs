import type { GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { imageField } from "@/cms/fields/pageFields";
import { revalidateHome } from "@/cms/revalidate";

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Home page",
  admin: {
    group: "Home",
    description:
      "Section copy and project showcase on the home page. The animated hero, product catalog and process steps stay in code. Numbers, testimonials and awards are under “Shared sections”.",
  },
  access: { read: anyone, update: isAuthenticated },
  versions: { max: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateHome();
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Intro sections",
          fields: [
            {
              name: "bridgeTitle",
              type: "textarea",
              label: "Headline after the numbers",
              required: true,
              admin: {
                description: "Wrap words in **double asterisks** to emphasise them.",
              },
            },
            { name: "industryLabel", type: "text", label: "Projects section: small label" },
            {
              name: "industryTitle",
              type: "textarea",
              label: "Projects section: headline",
              required: true,
            },
            {
              name: "logoWallIntro",
              type: "text",
              label: "Client logos headline",
              required: true,
            },
          ],
        },
        {
          label: "Project showcase",
          fields: [
            {
              name: "projects",
              type: "array",
              label: "Projects",
              admin: { description: "Cards in the home page project carousel." },
              fields: [
                { name: "sector", type: "text", required: true },
                { name: "title", type: "text", required: true },
                { name: "location", type: "text", required: true },
                {
                  name: "href",
                  type: "text",
                  label: "Link",
                  required: true,
                  admin: { description: "Where the card goes, e.g. /solutions/healthcare." },
                },
                imageField("image", "Photo"),
              ],
            },
          ],
        },
      ],
    },
  ],
};
