import fs from "node:fs";
import path from "node:path";

import { NextResponse } from "next/server";

import { getPayloadClient } from "@/cms/getPayloadClient";

/**
 * Developer tool (disabled in production): write a new Postgres migration file into
 * `src/migrations` after you change collections/globals.
 *
 *   DATABASE_URL=postgres://… npm run dev     (local Postgres)
 *   npm run migrate:create -- add_something
 *
 * Replaces `payload migrate:create`, whose CLI does not run on some Node/tsx combinations.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const databaseUrl = process.env.DATABASE_URL ?? "";
  if (!/^postgres(ql)?:\/\//.test(databaseUrl)) {
    return NextResponse.json(
      { error: "Start the dev server with a postgres:// DATABASE_URL first." },
      { status: 400 },
    );
  }

  const name = new URL(request.url).searchParams.get("name")?.trim() || "update";
  const dir = path.join(process.cwd(), "src", "migrations");
  const before = new Set(fs.readdirSync(dir));
  const indexBefore = fs.readFileSync(path.join(dir, "index.ts"), "utf8");
  const payload = await getPayloadClient();
  const db = payload.db as unknown as {
    createMigration: (args: Record<string, unknown>) => Promise<void>;
  };
  await db.createMigration({ payload, migrationName: name, forceAcceptWarning: true });

  // Payload writes a migration even when nothing changed. Drop empty ones.
  const created = fs.readdirSync(dir).filter((file) => !before.has(file));
  const sqlFile = created.find((file) => file.endsWith(".ts"));
  const isEmpty = sqlFile
    ? !fs.readFileSync(path.join(dir, sqlFile), "utf8").includes("db.execute")
    : false;
  if (isEmpty) {
    for (const file of created) fs.unlinkSync(path.join(dir, file));
    fs.writeFileSync(path.join(dir, "index.ts"), indexBefore);
    return NextResponse.json({ ok: true, created: false, message: "No schema changes." });
  }

  // Payload lists every .ts file in the folder, including our `runOnce.ts` helper. Remove it again.
  const indexPath = path.join(dir, "index.ts");
  const cleaned = fs
    .readFileSync(indexPath, "utf8")
    .replace(/^import \* as migration_runOnce .*\n/m, "")
    .replace(/\n  \{\n    up: migration_runOnce\.up,[\s\S]*?\n  \},?(?=\n\];)/, "");
  fs.writeFileSync(indexPath, cleaned);

  return NextResponse.json({ ok: true, created: true, name, files: created });
}
