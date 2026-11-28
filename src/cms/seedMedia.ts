import fs from "node:fs";
import path from "node:path";

import type { Payload } from "payload";

export type MediaId = number | string;

const MIME: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
};

/**
 * Library filename for a file under `public/`. Folder names are included so files that
 * share a name in different folders (e.g. several `feat-04.webp`) never collide.
 *   /images/solutions/commercial/feat-04.webp -> solutions-commercial-feat-04.webp
 */
export function uniqueMediaName(src: string): string {
  return src
    .replace(/^\//, "")
    .replace(/^images\//, "")
    .replace(/\//g, "-");
}

/** Upload a file from `public/` into the Media library (deduped by its unique name). */
export async function ensureMedia(
  payload: Payload,
  src: string,
  alt: string,
): Promise<MediaId | null> {
  const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  if (!fs.existsSync(filePath)) {
    console.warn(`[cms:seed] image not found, skipped: ${src}`);
    return null;
  }

  const name = uniqueMediaName(src);
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: name } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  if (existing.docs[0]) return existing.docs[0].id as MediaId;

  const data = fs.readFileSync(filePath);
  const mimetype = MIME[path.extname(filePath).toLowerCase()];
  if (!mimetype) {
    console.warn(`[cms:seed] unsupported image type, skipped: ${src}`);
    return null;
  }

  const created = await payload.create({
    collection: "media",
    data: { alt },
    file: { data, mimetype, name, size: data.length },
    overrideAccess: true,
  });
  return created.id as MediaId;
}
