/**
 * Seed Payload globals from `src/data/*`.
 *
 * Prefer the Next runtime (avoids Payload CLI + tsx/undici issues):
 *   npm run dev
 *   npm run seed:cms
 *
 * Direct script (may fail under some Node/tsx combos):
 *   npx tsx --env-file=.env scripts/seed-cms.ts --direct
 */
const base =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.PAYLOAD_PUBLIC_SERVER_URL ||
  "http://localhost:3000";

async function seedViaHttp() {
  const secret = process.env.SEED_SECRET || process.env.PAYLOAD_SECRET || "";
  const res = await fetch(`${base}/api/cms/seed`, {
    method: "POST",
    headers: secret ? { "x-seed-secret": secret } : {},
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error("Seed HTTP failed:", res.status, body);
    process.exit(1);
  }
  console.log(body);
  console.log("Seed complete via", `${base}/api/cms/seed`);
}

async function seedDirect() {
  const { config } = await import("dotenv");
  config();
  // Dynamic import keeps this path optional
  const { getPayload } = await import("payload");
  const payloadConfig = (await import("../src/payload.config")).default;
  const { seedSiteChrome } = await import("../src/cms/seedSiteChrome");
  // Warm payload
  await getPayload({ config: payloadConfig });
  await seedSiteChrome();
  console.log("Seed complete (direct).");
}

const direct = process.argv.includes("--direct");

(direct ? seedDirect() : seedViaHttp())
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
