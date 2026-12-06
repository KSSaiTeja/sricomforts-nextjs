import { getCmsMode, shouldPreferCms, shouldQueryCms } from "../mode";
import { mediaUrl } from "./mediaUrl";

/**
 * Resolve page content for the marketing site.
 *
 * - `static`: never touches the database, returns `fallback`.
 * - `shadow` / `cms`: returns CMS content, or `fallback` when the CMS is empty,
 *   not seeded yet, or unreachable (errors are logged, never thrown, and never cached).
 *
 * `load` should be a function wrapped in `unstable_cache` that THROWS on failure
 * (so failures are not cached) and returns `null` when the CMS has no content.
 */
export async function resolveContent<T>(
  name: string,
  load: () => Promise<T | null>,
  fallback: T,
): Promise<T> {
  const mode = getCmsMode();
  if (!shouldQueryCms(mode)) return fallback;

  try {
    const cms = await load();
    if (cms == null || !shouldPreferCms(mode)) {
      if (mode === "shadow" || cms == null) {
        console.info(`[cms:${mode}] ${name} falling back to static data`);
      }
      return fallback;
    }
    if (mode === "shadow") console.info(`[cms:shadow] ${name} source=cms`);
    return cms;
  } catch (error) {
    console.error(`[cms] Failed to load ${name} from Payload:`, error);
    return fallback;
  }
}

type MediaLike =
  | {
      url?: string | null;
      alt?: string | null;
    }
  | number
  | string
  | null
  | undefined;

/** Resolve a populated Payload media doc to `{ src, alt }`. */
export function mediaToImage(
  media: MediaLike,
  fallback: { src: string; alt: string },
): { src: string; alt: string } {
  const src = mediaUrl(media);
  if (src && media && typeof media === "object") {
    return { src, alt: media.alt?.trim() || fallback.alt };
  }
  return fallback;
}

export function cleanList(
  rows: Array<{ text?: string | null; label?: string | null } | null> | null | undefined,
  key: "text" | "label" = "text",
): string[] {
  if (!rows?.length) return [];
  return rows
    .map((row) => row?.[key]?.trim())
    .filter((value): value is string => Boolean(value));
}
