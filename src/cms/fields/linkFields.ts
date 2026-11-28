import type { Field } from "payload";

export const linkFields: Field[] = [
  {
    name: "label",
    type: "text",
    required: true,
  },
  {
    name: "href",
    type: "text",
    required: true,
    admin: {
      description: "Path or URL, e.g. /contact or https://…",
    },
  },
];
