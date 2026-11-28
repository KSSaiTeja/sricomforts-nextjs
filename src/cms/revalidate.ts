import { CMS_TAGS, type CmsTag } from "./tags";

/**
 * Invalidate tagged caches after Payload saves (Next 16 requires a profile).
 *
 * `{ expire: 0 }` means no stale copy is served: the first visit after "Save" already shows the
 * change (editors expect Save = live). The `"max"` profile would show the old page once first.
 */
export async function revalidateCmsTags(...tags: CmsTag[]) {
  try {
    const { revalidateTag } = await import("next/cache");
    const unique = new Set(tags);
    for (const tag of unique) {
      revalidateTag(tag, { expire: 0 });
    }
  } catch {
    // Seed / CLI runs outside a Next request — skip quietly.
  }
}

async function revalidatePaths(
  paths: Array<{ path: string; type?: "page" | "layout" }>,
) {
  try {
    const { revalidatePath } = await import("next/cache");
    for (const { path, type } of paths) {
      if (type) revalidatePath(path, type);
      else revalidatePath(path);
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
  await revalidatePaths([{ path: "/", type: "layout" }]);
}

/** Blog list, article and category pages. */
export async function revalidateBlog() {
  await revalidateCmsTags(CMS_TAGS.blog);
  await revalidatePaths([{ path: "/blog", type: "layout" }]);
}

export async function revalidateCareers() {
  await revalidateCmsTags(CMS_TAGS.careers);
  await revalidatePaths([{ path: "/career", type: "page" }]);
}

export async function revalidateContact() {
  await revalidateCmsTags(CMS_TAGS.contact);
  await revalidatePaths([{ path: "/contact", type: "page" }]);
}

export async function revalidateServices() {
  await revalidateCmsTags(CMS_TAGS.services);
  await revalidatePaths([{ path: "/services", type: "layout" }]);
}

export async function revalidateSolutions() {
  await revalidateCmsTags(CMS_TAGS.solutions);
  await revalidatePaths([{ path: "/solutions", type: "layout" }]);
}

export async function revalidateAbout() {
  await revalidateCmsTags(CMS_TAGS.about);
  await revalidatePaths([{ path: "/about", type: "page" }]);
}

export async function revalidateHome() {
  await revalidateCmsTags(CMS_TAGS.home);
  await revalidatePaths([{ path: "/", type: "page" }]);
}

/** Stats, testimonials and awards appear on both the home and About pages. */
export async function revalidateShared() {
  await revalidateCmsTags(CMS_TAGS.shared);
  await revalidatePaths([
    { path: "/", type: "page" },
    { path: "/about", type: "page" },
  ]);
}

/** Every page (used after a restart or restore). */
export async function revalidateEverything() {
  await revalidatePaths([{ path: "/", type: "layout" }]);
}

/** Page titles / search descriptions appear on several pages. */
export async function revalidateSeo() {
  await revalidateCmsTags(CMS_TAGS.seo);
  await revalidatePaths([{ path: "/", type: "layout" }]);
}
