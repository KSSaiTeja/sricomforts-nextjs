export type CmsMode = "static" | "shadow" | "cms";

export function getCmsMode(): CmsMode {
  const raw = (process.env.CMS_MODE ?? "static").toLowerCase().trim();
  if (raw === "cms" || raw === "shadow" || raw === "static") return raw;
  return "static";
}

export function shouldQueryCms(mode: CmsMode = getCmsMode()): boolean {
  return mode === "cms" || mode === "shadow";
}

export function shouldPreferCms(mode: CmsMode = getCmsMode()): boolean {
  return mode === "cms" || mode === "shadow";
}
