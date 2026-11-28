import { NextResponse } from "next/server";

import { CMS_TAGS, type CmsTag } from "@/cms/tags";
import { revalidateCmsTags, revalidateEverything } from "@/cms/revalidate";

/**
 * Refresh every CMS-backed page. Called by the server itself right after it starts
 * (see `src/instrumentation.ts`); can also be used manually after a restore:
 *   POST /api/cms/refresh   with header  x-seed-secret: <SEED_SECRET or PAYLOAD_SECRET>
 */
export async function POST(request: Request) {
  const expected = process.env.SEED_SECRET || process.env.PAYLOAD_SECRET;
  if (!expected || request.headers.get("x-seed-secret") !== expected) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await revalidateCmsTags(...(Object.values(CMS_TAGS) as CmsTag[]));
  await revalidateEverything();
  return NextResponse.json({ ok: true });
}
