import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { migrations } from "./migrations";
import { runOnce } from "./migrations/runOnce";
import { Awards } from "./collections/Awards";
import { BlogCategories } from "./collections/BlogCategories";
import { BlogPosts } from "./collections/BlogPosts";
import { Jobs } from "./collections/Jobs";
import { Media } from "./collections/Media";
import { Products } from "./collections/Products";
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
import { PageSeo } from "./globals/PageSeo";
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

// Vercel Blob keeps uploads on Vercel (no persistent disk there). Cloudflare R2 wins if both are set.
const blobToken = process.env.BLOB_READ_WRITE_TOKEN ?? "";
const useBlob = Boolean(blobToken) && !useR2;

// Serverless functions each hold their own connections, so keep every pool small.
const onVercel = Boolean(process.env.VERCEL);

/**
 * Origins allowed to use the admin's login cookie (CSRF protection), production only.
 * The public URL plus its www / non-www twin, Render's *.onrender.com address and the
 * project's *.vercel.app production address.
 */
function trustedOrigins(): string[] {
  if (process.env.NODE_ENV !== "production") return [];
  const origins = new Set<string>();
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  for (const raw of [
    process.env.NEXT_PUBLIC_SERVER_URL,
    process.env.RENDER_EXTERNAL_URL,
    vercelHost ? `https://${vercelHost}` : undefined,
  ]) {
    if (!raw) continue;
    try {
      const url = new URL(raw);
      origins.add(url.origin);
      const host = url.hostname;
      const twin = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
      if (host.includes(".") && !/^\d+(\.\d+){3}$/.test(host)) {
        origins.add(`${url.protocol}//${twin}${url.port ? `:${url.port}` : ""}`);
      }
    } catch {
      // ignore malformed values
    }
  }
  return [...origins];
}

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
  // Order = admin sidebar order (content first, account last).
  collections: [
    Media,
    BlogCategories,
    BlogPosts,
    Products,
    ServicePages,
    SolutionPages,
    Jobs,
    TeamMembers,
    Testimonials,
    Awards,
    Users,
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
    PageSeo,
  ],
  csrf: trustedOrigins(),
  upload: {
    // Images only (see Media); keep uploads sensible for a marketing site.
    limits: { fileSize: 15 * 1024 * 1024 },
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: usePostgres
    ? postgresAdapter({
        pool: {
          connectionString: databaseUrl,
          max: onVercel ? 3 : 10,
          idleTimeoutMillis: onVercel ? 10_000 : 30_000,
        },
        // Production never auto-pushes the schema: committed migrations run on start instead.
        migrationDir: path.resolve(dirname, "migrations"),
        prodMigrations: runOnce(migrations),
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
    ...(useBlob
      ? [
          vercelBlobStorage({
            collections: {
              // Serve files from the Blob CDN URL instead of streaming through a Payload function.
              media: { disablePayloadAccessControl: true },
            },
            token: blobToken,
            // Upload straight from the browser: Vercel functions reject request bodies over 4.5 MB.
            clientUploads: true,
          }),
        ]
      : []),
  ],
  sharp,
});
