import type { Field, GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { revalidateSeo } from "@/cms/revalidate";

const page = (name: string, label: string): Field => ({
  name,
  type: "group",
  label,
  fields: [
    {
      name: "title",
      type: "text",
      label: "Page title",
      admin: { description: "Shown in the browser tab and as the headline in Google results." },
    },
    {
      name: "description",
      type: "textarea",
      label: "Search description",
      admin: { description: "One or two sentences shown under the title in Google. Aim for under 160 characters." },
    },
  ],
});

export const PageSeo: GlobalConfig = {
  slug: "page-seo",
  label: "Page titles & search text",
  admin: {
    group: "Site settings",
    description:
      "The title and description Google shows for the Home, About, Blog, Careers and Contact pages. Services, Solutions and blog articles have their own fields on each page.",
  },
  access: { read: anyone, update: isAuthenticated },
  versions: { max: 25 },
  hooks: {
    afterChange: [
      async () => {
        await revalidateSeo();
      },
    ],
  },
  fields: [
    page("home", "Home page"),
    page("about", "About page"),
    page("blog", "Blog page"),
    page("career", "Careers page"),
    page("contact", "Contact page"),
  ],
};
