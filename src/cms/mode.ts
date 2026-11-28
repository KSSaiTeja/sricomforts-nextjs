export type CmsMode = "static" | "shadow" | "cms";

export function getCmsMode(): CmsMode {
  const raw = (process.env.CMS_MODE ?? "static").toLowerCase().trim();
  if (raw === "cms" || raw === "shadow" || raw === "static") return raw;
  return "static";
}

/**
 * `next build` does not read the CMS database on hosts such as Render, which do not give the
 * build step access to the private database network. Pages are built from the static data and are
 * refreshed from the CMS on the first request after the server starts (see `instrumentation.ts`).
 *
 * Vercel is the exception: its build reaches the (public) database, so there the build reads the
 * CMS directly and applies pending migrations. Pages are then correct from the first request.
 */
function isBuildPhase(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build" && !process.env.VERCEL;
}

export function shouldQueryCms(mode: CmsMode = getCmsMode()): boolean {
  if (isBuildPhase()) return false;
  return mode === "cms" || mode === "shadow";
}

export function shouldPreferCms(mode: CmsMode = getCmsMode()): boolean {
  return mode === "cms" || mode === "shadow";
}
