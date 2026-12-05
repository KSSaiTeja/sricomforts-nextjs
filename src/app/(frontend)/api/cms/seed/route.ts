import { NextResponse } from "next/server";

import { seedAbout, seedHome, seedShared } from "@/cms/seedAbout";
import { seedAll } from "@/cms/seedAll";
import { seedBlog, seedCareers, seedContact } from "@/cms/seedContent";
import { seedServices, seedSolutions } from "@/cms/seedPages";
import { seedSeo } from "@/cms/seedSeo";
import { seedSiteChrome } from "@/cms/seedSiteChrome";

/** Force-seed re-uploads award/blog media from the live CDN; allow a long run on Fluid Compute. */
export const maxDuration = 800;

type SeedScope =
  | "all"
  | "shared"
  | "blog"
  | "services"
  | "solutions"
  | "about"
  | "home"
  | "careers"
  | "contact"
  | "seo"
  | "chrome";

const SCOPES = new Set<SeedScope>([
  "all",
  "shared",
  "blog",
  "services",
  "solutions",
  "about",
  "home",
  "careers",
  "contact",
  "seo",
  "chrome",
]);

/**
 * Local/dev seed endpoint. Disabled in production unless SEED_SECRET matches.
 * POST /api/cms/seed  with header  x-seed-secret: <SEED_SECRET or PAYLOAD_SECRET>
 *
 * Safe to re-run: collections and pages that already have content are kept.
 * Add ?force=1 to overwrite pages/globals (never deletes collection entries).
 * Add ?scope=shared|blog|services|… to seed one area (avoids production timeouts).
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    const expected = process.env.SEED_SECRET || process.env.PAYLOAD_SECRET;
    const provided = request.headers.get("x-seed-secret");
    if (!expected || provided !== expected) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  try {
    const url = new URL(request.url);
    const force = url.searchParams.get("force") === "1";
    const scopeParam = (url.searchParams.get("scope") || "all").toLowerCase();
    const scope = (SCOPES.has(scopeParam as SeedScope) ? scopeParam : "all") as SeedScope;

    if (scope === "all") {
      const result = await seedAll({ force });
      return NextResponse.json({
        ...result,
        scope,
        message:
          "Seeded site chrome, blog, careers, contact, services, solutions, about, home and shared sections (existing edits kept unless ?force=1). Set CMS_MODE=cms to serve from CMS.",
      });
    }

    const options = { force };
    let result: unknown;
    switch (scope) {
      case "shared":
        result = await seedShared(options);
        break;
      case "blog":
        result = await seedBlog(options);
        break;
      case "services":
        result = await seedServices(options);
        break;
      case "solutions":
        result = await seedSolutions(options);
        break;
      case "about":
        result = await seedAbout(options);
        break;
      case "home":
        result = await seedHome(options);
        break;
      case "careers":
        result = await seedCareers(options);
        break;
      case "contact":
        result = await seedContact(options);
        break;
      case "seo":
        result = await seedSeo(options);
        break;
      case "chrome":
        result = await seedSiteChrome();
        break;
    }

    return NextResponse.json({
      ok: true,
      scope,
      force,
      result,
      message: `Seeded scope=${scope} (force=${force}).`,
    });
  } catch (error) {
    console.error("[cms:seed]", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Seed failed",
      },
      { status: 500 },
    );
  }
}
