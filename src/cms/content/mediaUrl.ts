import staticMediaManifest from "@/lib/assets/staticMediaManifest.json";

const manifest = staticMediaManifest as Record<string, string>;

/**
 * Public URL for a populated Payload media doc.
 * Seeded media resolves to its `public/` file (CDN-cached, refreshed on every deploy);
 * editor uploads keep their storage URL.
 */
export function mediaUrl(media: unknown): string | undefined {
  if (!media || typeof media !== "object") return undefined;
  const doc = media as { filename?: unknown; url?: unknown };
  if (typeof doc.filename === "string") {
    const local = manifest[doc.filename];
    if (local) return local;
  }
  return typeof doc.url === "string" && doc.url.trim() ? doc.url.trim() : undefined;
}
