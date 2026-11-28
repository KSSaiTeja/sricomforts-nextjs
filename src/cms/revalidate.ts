import { CMS_TAGS, type CmsTag } from "./tags";

/** Invalidate tagged caches after Payload saves (Next 16 requires a profile). */
export async function revalidateCmsTags(...tags: CmsTag[]) {
  try {
    const { revalidateTag } = await import("next/cache");
    const unique = new Set(tags);
    for (const tag of unique) {
      revalidateTag(tag, "max");
    }
  } catch {
    // Seed / CLI runs outside a Next request — skip quietly.
  }
}

export async function revalidateSiteChrome() {
  await revalidateCmsTags(
    CMS_TAGS.siteChrome,
    CMS_TAGS.navigation,
    CMS_TAGS.footer,
    CMS_TAGS.siteSettings,
  );
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch {
    // Seed / CLI runs outside a Next request — skip quietly.
  }
}
