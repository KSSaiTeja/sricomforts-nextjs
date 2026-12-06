/**
 * Maps CMS media filenames (as created by the seed, see `uniqueMediaName` in
 * src/cms/seedMedia.ts) to the matching file under `public/`.
 *
 * Seeded media is served from `public/` via the CDN instead of Vercel Blob, so
 * regenerated assets show up on deploy and skip the Payload file route.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outFile = path.join(root, "src/lib/assets/staticMediaManifest.json");

const EXT = new Set([".webp", ".png", ".jpg", ".jpeg", ".svg", ".gif", ".avif"]);
const SKIP_DIRS = new Set(["_originals", "_studio", "frames", "videos", "fonts"]);

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out);
    } else if (EXT.has(path.extname(entry.name).toLowerCase())) {
      out.push("/" + path.relative(publicDir, full).split(path.sep).join("/"));
    }
  }
  return out;
}

const uniqueMediaName = (src) =>
  src.replace(/^\//, "").replace(/^images\//, "").replace(/\//g, "-");

const manifest = {};
for (const src of walk(publicDir, []).sort()) {
  manifest[uniqueMediaName(src)] ??= src;
}

fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2) + "\n");
console.log(`static media manifest: ${Object.keys(manifest).length} entries`);
