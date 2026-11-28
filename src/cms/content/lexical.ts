import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical";

/** Convert plain paragraphs into a Lexical editor state (used by the seed). */
export function paragraphsToLexical(paragraphs: readonly string[]): DefaultTypedEditorState {
  return {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction: "ltr",
        textFormat: 0,
        textStyle: "",
        children: [
          {
            type: "text",
            text,
            format: 0,
            detail: 0,
            mode: "normal",
            style: "",
            version: 1,
          },
        ],
      })),
    },
  } as unknown as DefaultTypedEditorState;
}

/** True when a Lexical state has at least one block. */
export function hasLexicalContent(state: unknown): state is DefaultTypedEditorState {
  const children = (state as { root?: { children?: unknown[] } } | null)?.root?.children;
  return Array.isArray(children) && children.length > 0;
}
