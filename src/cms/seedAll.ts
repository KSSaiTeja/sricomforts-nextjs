import { seedAbout, seedHome, seedShared } from "./seedAbout";
import { getPayloadClient } from "./getPayloadClient";
import { isGlobalEmpty, seedPhase2Content, type SeedOptions } from "./seedContent";
import { seedServices, seedSolutions } from "./seedPages";
import { seedSeo } from "./seedSeo";
import { seedSiteChrome } from "./seedSiteChrome";

/**
 * Everything seedable from `src/data`: site chrome + Phase 2 content + services + solutions + about/home/shared sections.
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
  const services = await seedServices({ force });
  const solutions = await seedSolutions({ force });
  const about = await seedAbout({ force });
  const home = await seedHome({ force });
  const shared = await seedShared({ force });
  const seo = await seedSeo({ force });
  return {
    ok: true as const,
    chrome: chromeSeeded,
    ...content,
    services,
    solutions,
    about,
    home,
    shared,
    seo,
  };
}
