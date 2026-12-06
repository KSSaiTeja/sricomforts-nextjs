/** Small, defensive accessors for untyped Payload documents. */

import { mediaUrl } from "./mediaUrl";

export type Doc = Record<string, unknown>;

export function asDoc(value: unknown): Doc {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Doc)
    : {};
}

export function asArray(value: unknown): Doc[] {
  return Array.isArray(value) ? value.map(asDoc) : [];
}

/** Non-empty string, else `undefined`. */
export function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

/** CMS value when set, otherwise the fallback. */
export function pick(value: unknown, fallback: string): string {
  return asString(value) ?? fallback;
}

/** `[{ text }]` rows -> string[] (empty rows dropped). */
export function textRows(value: unknown): string[] {
  return asArray(value)
    .map((row) => asString(row.text)?.trim())
    .filter((text): text is string => Boolean(text));
}

/**
 * `{ media, alt }` group -> `{ src, alt }`.
 * Alt text on the group wins, then the media's own alt, then the fallback.
 */
export function asImage(
  value: unknown,
  fallback: { src: string; alt: string },
): { src: string; alt: string } {
  const group = asDoc(value);
  const media = asDoc(group.media);
  const src = mediaUrl(media);
  if (!src) return { src: fallback.src, alt: asString(group.alt) ?? fallback.alt };
  return {
    src,
    alt: asString(group.alt) ?? asString(media.alt) ?? fallback.alt,
  };
}

/**
 * Map CMS rows over a list; `null` rows are dropped. Returns `fallback` when the CMS list is empty.
 * `fallbackItem` is the static item at the same position (used for images/flags the CMS lacks).
 */
export function mapList<T, F>(
  rows: unknown,
  fallback: F[],
  map: (row: Doc, fallbackItem: F | undefined, index: number) => T | null,
): T[] | F[] {
  const mapped = asArray(rows)
    .map((row, index) => map(row, fallback[index], index))
    .filter((item): item is T => item !== null);
  return mapped.length ? mapped : fallback;
}
