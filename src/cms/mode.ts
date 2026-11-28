export type CmsMode = "static" | "shadow" | "cms";

export function getCmsMode(): CmsMode {
  const raw = (process.env.CMS_MODE ?? "static").toLowerCase().trim();
  if (raw === "cms" || raw === "shadow" || raw === "static") return raw;
  return "static";
}

/**
 * `next build` never reads the CMS database (hosts such as Render do not give the build step
 * access to the private database network). Pages are built from the static data and are
 * refreshed from the CMS on the first request after the server starts (see `instrumentation.ts`).
 */
function isBuildPhase(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

export function shouldQueryCms(mode: CmsMode = getCmsMode()): boolean {
  if (isBuildPhase()) return false;
  return mode === "cms" || mode === "shadow";
}

export function shouldPreferCms(mode: CmsMode = getCmsMode()): boolean {
  return mode === "cms" || mode === "shadow";
}
