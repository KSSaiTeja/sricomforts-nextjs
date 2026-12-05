import fs from "node:fs";
import path from "node:path";

import type { Payload } from "payload";

export type MediaId = number | string;

export type EnsureMediaOptions = {
  /** Re-upload bytes even when a Media row with the same filename already exists. */
  force?: boolean;
};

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

/** Uploads currently in progress, so two seed steps asking for the same file share one upload. */
const inFlight = new Map<string, Promise<MediaId | null>>();

async function findByName(payload: Payload, name: string): Promise<MediaId | null> {
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: name } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  return (existing.docs[0]?.id as MediaId | undefined) ?? null;
}

async function readImageBytes(src: string): Promise<{ data: Buffer; mimetype: string } | null> {
  const rel = src.replace(/^\//, "");
  const filePath = path.join(process.cwd(), "public", rel);
  const mimetype = MIME[path.extname(rel).toLowerCase()];
  if (!mimetype) {
    console.warn(`[cms:seed] unsupported image type, skipped: ${src}`);
    return null;
  }

  if (fs.existsSync(filePath)) {
    return { data: fs.readFileSync(filePath), mimetype };
  }

  // Vercel serverless has no `public/` disk. Fetch the already-deployed static asset.
  const base = (
    process.env.NEXT_PUBLIC_SERVER_URL ||
    process.env.PAYLOAD_PUBLIC_SERVER_URL ||
    ""
  ).replace(/\/$/, "");
  if (!base) {
    console.warn(`[cms:seed] image not found locally and no SERVER_URL, skipped: ${src}`);
    return null;
  }

  try {
    const res = await fetch(`${base}/${rel}`);
    if (!res.ok) {
      console.warn(`[cms:seed] image fetch ${res.status}, skipped: ${src}`);
      return null;
    }
    return { data: Buffer.from(await res.arrayBuffer()), mimetype };
  } catch (error) {
    console.warn(`[cms:seed] image fetch failed, skipped: ${src}`, error);
    return null;
  }
}

/** Upload a file from `public/` (or the live site URL) into the Media library. */
export function ensureMedia(
  payload: Payload,
  src: string,
  alt: string,
  options: EnsureMediaOptions = {},
): Promise<MediaId | null> {
  const key = `${uniqueMediaName(src)}:${options.force ? "force" : "keep"}`;
  const pending = inFlight.get(key);
  if (pending) return pending;

  const run = uploadMedia(payload, src, alt, options).finally(() => inFlight.delete(key));
  inFlight.set(key, run);
  return run;
}

async function uploadMedia(
  payload: Payload,
  src: string,
  alt: string,
  options: EnsureMediaOptions,
): Promise<MediaId | null> {
  const name = uniqueMediaName(src);
  const found = await findByName(payload, name);
  if (found !== null && !options.force) return found;

  const loaded = await readImageBytes(src);
  if (!loaded) return null;

  const { data, mimetype } = loaded;
  const file = { data, mimetype, name, size: data.length };

  try {
    if (found !== null && options.force) {
      const updated = await payload.update({
        collection: "media",
        id: found,
        data: { alt },
        file,
        overrideAccess: true,
      });
      return updated.id as MediaId;
    }

    const created = await payload.create({
      collection: "media",
      data: { alt },
      file,
      overrideAccess: true,
    });
    return created.id as MediaId;
  } catch (error) {
    // Another process (or a retried seed) may have uploaded it a moment ago.
    const raced = await findByName(payload, name);
    if (raced !== null) return raced;
    const details = (error as { data?: { errors?: unknown } }).data?.errors;
    console.error(`[cms:seed] could not upload ${src} as ${name}`, JSON.stringify(details ?? String(error)));
    throw error;
  }
}
