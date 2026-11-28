/**
 * Tiny inline markup for headlines: wrap words in **double asterisks** to emphasise them.
 * Editors type plain text, the site renders `<strong>` (animated) for the marked words.
 */
export type MarkupPart = string | { strong: string };

export function parseMarkup(text: string): MarkupPart[] {
  const parts: MarkupPart[] = [];
  text.split("**").forEach((chunk, index) => {
    if (!chunk) return;
    parts.push(index % 2 === 1 ? { strong: chunk } : chunk);
  });
  return parts;
}

export function toMarkup(parts: readonly MarkupPart[]): string {
  return parts
    .map((part) => (typeof part === "string" ? part : `**${part.strong}**`))
    .join("");
}

/** One headline row per line. */
export function parseMarkupLines(text: string): MarkupPart[][] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map(parseMarkup);
}

export function toMarkupLines(lines: readonly (readonly MarkupPart[])[]): string {
  return lines.map(toMarkup).join("\n");
}
