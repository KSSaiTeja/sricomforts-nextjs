import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Awards } from "./collections/Awards";
import { BlogCategories } from "./collections/BlogCategories";
import { BlogPosts } from "./collections/BlogPosts";
import { Jobs } from "./collections/Jobs";
import { Media } from "./collections/Media";
import { ServicePages } from "./collections/ServicePages";
import { SolutionPages } from "./collections/SolutionPages";
import { TeamMembers } from "./collections/TeamMembers";
import { Testimonials } from "./collections/Testimonials";
import { Users } from "./collections/Users";
import { AboutPage } from "./globals/AboutPage";
import { CareersPage } from "./globals/CareersPage";
import { ContactPage } from "./globals/ContactPage";
import { Footer } from "./globals/Footer";
import { HomePage } from "./globals/HomePage";
import { Navigation } from "./globals/Navigation";
import { SharedSections } from "./globals/SharedSections";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const databaseUrl = process.env.DATABASE_URL ?? "";
const usePostgres =
  databaseUrl.startsWith("postgres://") ||
  databaseUrl.startsWith("postgresql://");

const r2Bucket = process.env.R2_BUCKET ?? process.env.S3_BUCKET ?? "";
const r2AccessKey =
  process.env.R2_ACCESS_KEY_ID ?? process.env.S3_ACCESS_KEY_ID ?? "";
const r2SecretKey =
  process.env.R2_SECRET_ACCESS_KEY ?? process.env.S3_SECRET_ACCESS_KEY ?? "";
const r2Endpoint = process.env.R2_ENDPOINT ?? process.env.S3_ENDPOINT ?? "";
const r2Region =
  process.env.R2_REGION ?? process.env.S3_REGION ?? "auto";
const useR2 = Boolean(r2Bucket && r2AccessKey && r2SecretKey && r2Endpoint);

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: "light",
    meta: {
      titleSuffix: "· Sri Comforts CMS",
      icons: [
        {
          rel: "icon",
          type: "image/svg+xml",
          url: "/logo/logo-icon.svg",
        },
      ],
    },
    components: {
      graphics: {
        Logo: "/components/cms/AdminLogo#AdminLogo",
        Icon: "/components/cms/AdminIcon#AdminIcon",
      },
      providers: [
        "/components/cms/ForceLightTheme#ForceLightTheme",
        "/components/cms/PasswordRevealProvider#PasswordRevealProvider",
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    BlogCategories,
    BlogPosts,
    Jobs,
    ServicePages,
    SolutionPages,
    TeamMembers,
    Testimonials,
    Awards,
  ],
  globals: [
    SiteSettings,
    Navigation,
    Footer,
    CareersPage,
    ContactPage,
    AboutPage,
    HomePage,
    SharedSections,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: usePostgres
    ? postgresAdapter({
        pool: {
          connectionString: databaseUrl,
        },
      })
    : sqliteAdapter({
        client: {
          url: databaseUrl || `file:${path.resolve(dirname, "../payload.db")}`,
        },
      }),
  plugins: [
    ...(useR2
      ? [
          s3Storage({
            collections: {
              media: true,
            },
            bucket: r2Bucket,
            config: {
              credentials: {
                accessKeyId: r2AccessKey,
                secretAccessKey: r2SecretKey,
              },
              region: r2Region,
              endpoint: r2Endpoint,
              forcePathStyle: true,
            },
          }),
        ]
      : []),
  ],
  sharp,
});
