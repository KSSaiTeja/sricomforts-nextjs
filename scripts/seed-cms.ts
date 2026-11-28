/**
 * Seed Payload content from `src/data/*` (site chrome, blog, careers, contact).
 * Safe to re-run; add --force to overwrite pages/globals that already have content.
 *
 * Prefer the Next runtime (avoids Payload CLI + tsx/undici issues):
 *   npm run dev
 *   npm run seed:cms
 *
 * Direct script (may fail under some Node/tsx combos):
 *   npx tsx --env-file=.env scripts/seed-cms.ts --direct
 */
export {};

const base =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.PAYLOAD_PUBLIC_SERVER_URL ||
  "http://localhost:3000";

const force = process.argv.includes("--force");

async function seedViaHttp() {
  const secret = process.env.SEED_SECRET || process.env.PAYLOAD_SECRET || "";
  const res = await fetch(`${base}/api/cms/seed${force ? "?force=1" : ""}`, {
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
  const { seedAll } = await import("../src/cms/seedAll");
  // Warm payload
  await getPayload({ config: payloadConfig });
  console.log(await seedAll({ force }));
  console.log("Seed complete (direct).");
}

const direct = process.argv.includes("--direct");

(direct ? seedDirect() : seedViaHttp())
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
