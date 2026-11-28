import { getPayloadClient } from "./getPayloadClient";
import { isGlobalEmpty, seedPhase2Content, type SeedOptions } from "./seedContent";
import { seedSiteChrome } from "./seedSiteChrome";

/**
 * Everything seedable from `src/data`: site chrome + Phase 2 content.
 * Safe to re-run: existing client edits are kept unless `force` is set.
 */
export async function seedAll({ force = false }: SeedOptions = {}) {
  const payload = await getPayloadClient();

  let chromeSeeded = false;
  if (force || (await isGlobalEmpty(payload, "site-settings", "phoneDisplay"))) {
    await seedSiteChrome();
    chromeSeeded = true;
  }

  const content = await seedPhase2Content({ force });
  return { ok: true as const, chrome: chromeSeeded, ...content };
}
