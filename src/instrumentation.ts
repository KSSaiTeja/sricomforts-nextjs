/**
 * Runs once when the production server starts.
 *
 * 1. Starts Payload, which applies any pending database migrations (single process, so no races).
 * 2. Asks the running server to refresh every CMS-backed page, because the pages built at deploy
 *    time were generated from the static data (the build never touches the CMS database).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NODE_ENV !== "production") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  // Vercel runs serverless functions: the build already read the CMS and applied migrations,
  // and there is no long-lived server to refresh after start.
  if (process.env.VERCEL) return;

  const { getCmsMode } = await import("./cms/mode");
  if (getCmsMode() === "static") return;

  const { getPayloadClient } = await import("./cms/getPayloadClient");
  await getPayloadClient();

  // Fire and forget: the server is not listening yet, so retry until it answers.
  void refreshCmsPages();
}

async function refreshCmsPages() {
  const secret = process.env.SEED_SECRET || process.env.PAYLOAD_SECRET || "";
  const port = process.env.PORT || "3000";

  for (let attempt = 1; attempt <= 10; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const response = await fetch(`http://127.0.0.1:${port}/api/cms/refresh`, {
        method: "POST",
        headers: { "x-seed-secret": secret },
      });
      if (response.ok) {
        console.info("[cms] Pages refreshed from the CMS after start.");
        return;
      }
    } catch {
      // server not accepting connections yet
    }
  }
  console.warn("[cms] Could not refresh pages after start; they update within 5 minutes.");
}
