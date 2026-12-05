import { NextResponse } from "next/server";

import { seedAll } from "@/cms/seedAll";

/** Force-seed re-uploads award/blog media from the live CDN; allow a long run on Fluid Compute. */
export const maxDuration = 800;

/**
 * Local/dev seed endpoint. Disabled in production unless SEED_SECRET matches.
 * POST /api/cms/seed  with header  x-seed-secret: <SEED_SECRET or PAYLOAD_SECRET>
 *
 * Safe to re-run: collections and pages that already have content are kept.
 * Add ?force=1 to overwrite pages/globals (never deletes collection entries).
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
    const force = new URL(request.url).searchParams.get("force") === "1";
    const result = await seedAll({ force });
    return NextResponse.json({
      ...result,
      message:
        "Seeded site chrome, blog, careers, contact, services, solutions, about, home and shared sections (existing edits kept unless ?force=1). Set CMS_MODE=cms to serve from CMS.",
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
