import { NextResponse } from "next/server";

import { seedSiteChrome } from "@/cms/seedSiteChrome";

/**
 * Local/dev seed endpoint. Disabled in production unless SEED_SECRET matches.
 * POST /api/cms/seed  with header  x-seed-secret: <SEED_SECRET or PAYLOAD_SECRET>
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
    const result = await seedSiteChrome();
    return NextResponse.json({
      ...result,
      message:
        "Seeded site-settings, navigation, and footer. Set CMS_MODE=cms and restart to serve from CMS.",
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
