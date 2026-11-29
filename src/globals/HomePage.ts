import type { Field, GlobalConfig } from "payload";

import { anyone, isAuthenticated } from "@/cms/access";
import { imageField, textListField } from "@/cms/fields/pageFields";
import { revalidateHome } from "@/cms/revalidate";

/** On/off switch for one home page section. Every section is on unless an editor turns it off. */
function showField(name: string, label: string, description: string): Field {
  return {
    name,
    type: "checkbox",
    label,
    defaultValue: true,
    admin: { description },
  };
}

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Home page",
  admin: {
    group: "Home",
    description:
      "Section copy on the home page. Products are under “Products”. Numbers, testimonials and awards are under “Shared sections”. The animated hero, the client logos and the step videos stay in code.",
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
          label: "Products section",
          description:
            "The heading and button labels above the catalog. Add, edit or delete the products themselves under “Products” in the sidebar.",
          fields: [
            { name: "productsLabel", type: "text", label: "Small label" },
            {
              name: "productsTitle",
              type: "textarea",
              label: "Headline",
              admin: {
                description: "Wrap words in **double asterisks** to emphasise them.",
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "productsViewLabel",
                  type: "text",
                  label: "“View product” button text",
                  admin: { width: "50%" },
                },
                {
                  name: "productsShopLabel",
                  type: "text",
                  label: "“Shop now” button text",
                  admin: { width: "50%" },
                },
              ],
            },
          ],
        },
        {
          label: "How it works",
          fields: [
            {
              name: "steps",
              type: "array",
              label: "Steps",
              minRows: 6,
              maxRows: 6,
              admin: {
                isSortable: false,
                description:
                  "The six steps in the scrolling “how it works” section. Each step is paired with a fixed video, so you can edit the text and the poster image, but not add, remove or reorder steps.",
              },
              fields: [
                { name: "label", type: "textarea", label: "Step text", required: true },
                imageField("poster", "Poster image (optional, shown while the video loads)"),
              ],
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
        {
          label: "Contact form",
          description:
            "The contact form at the bottom of the home page. The Contact page has its own copy.",
          fields: [
            textListField("formTitle", "Headline lines", "Each line is shown on its own row."),
            { name: "formSubtitle", type: "textarea", label: "Intro text" },
            textListField("formBullets", "Bullet points"),
            { name: "formTrusted", type: "text", label: "Trust line" },
            textListField(
              "formHelpOptions",
              "“How can we help?” options",
              "Choices in the dropdown.",
            ),
            {
              name: "formSuccessMessage",
              type: "text",
              label: "Thank-you message",
            },
          ],
        },
        {
          label: "Show / hide sections",
          description:
            "Turn a section off to hide it from the home page. Your content is kept, so you can turn it back on any time. The hero, header and footer always show.",
          fields: [
            showField("showLogoWall", "Client logos", "The scrolling wall of client logos."),
            showField("showProducts", "Product catalog", "The product showroom."),
            showField("showStats", "Key numbers", "The “at a glance” number cards (also on About)."),
            showField("showBridge", "Headline after the numbers", "The large statement above “how it works”."),
            showField("showHowItWorks", "How it works", "The scrolling steps with videos."),
            showField("showProjects", "Projects", "The projects headline and carousel."),
            showField("showTestimonials", "Testimonials", "Client testimonials (also on About)."),
            showField("showAwards", "Experience and awards", "Years of experience and the award gallery (also on About)."),
            showField("showContactForm", "Contact form", "The enquiry form at the bottom."),
          ],
        },
      ],
    },
  ],
};
