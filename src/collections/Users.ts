import type { CollectionConfig } from "payload";

import { isAuthenticated } from "@/cms/access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "Admin User",
    plural: "Admin Users",
  },
  admin: {
    useAsTitle: "email",
    group: "Account",
    description: "People who can sign in to /admin and edit website content.",
  },
  auth: {
    tokenExpiration: 60 * 60 * 8, // 8 hours
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000, // 10 minutes
    verify: false,
  },
  access: {
    // First-user bootstrap: allow create when no users exist; otherwise admins only.
    create: async ({ req }) => {
      if (req.user) return true;
      const users = await req.payload.find({
        collection: "users",
        limit: 1,
        depth: 0,
        overrideAccess: true,
      });
      return users.totalDocs === 0;
    },
    read: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
    // admin access must return boolean (not Where)
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Display name",
    },
  ],
};
