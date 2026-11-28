/**
 * Create a new Payload Postgres migration after changing collections/globals.
 *
 *   1. Start Postgres locally and run the dev server against it. Also set a correctly shaped
 *      storage token: Payload's storage plugin adds a hidden `_objectKey` column to Media
 *      only while it is enabled, so generating a migration without it would DROP that column.
 *        BLOB_READ_WRITE_TOKEN=vercel_blob_rw_dummystore_dummyrandomstring \
 *        DATABASE_URL=postgres://postgres@localhost:5432/sricomforts npm run dev
 *   2. npm run migrate:create -- short_description
 *   3. Commit the new files in src/migrations.
 *
 * Production applies committed migrations automatically on start (see docs/CMS-PHASE5.md).
 */
export {};

const base =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.PAYLOAD_PUBLIC_SERVER_URL ||
  "http://localhost:3000";

const migrationName = process.argv.slice(2).find((arg) => !arg.startsWith("-")) ?? "update";

async function main() {
  const res = await fetch(`${base}/api/cms/migration?name=${encodeURIComponent(migrationName)}`, {
    method: "POST",
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error("Migration failed:", res.status, body);
    process.exit(1);
  }
  console.log(
    body.created ? "Migration created in src/migrations:" : "Nothing to do:",
    body.message ?? body.files,
  );
}

main().catch((error) => {
  console.error("Migration failed:", error);
  process.exit(1);
});
