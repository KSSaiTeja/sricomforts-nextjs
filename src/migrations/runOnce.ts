import { sql, type MigrateDownArgs, type MigrateUpArgs } from "@payloadcms/db-postgres";
import type { Migration } from "payload";

type PgMigration = {
  name: string;
  up: (args: MigrateUpArgs) => Promise<void>;
  down: (args: MigrateDownArgs) => Promise<void>;
};

/** Arbitrary, app-wide Postgres advisory-lock id for "running Payload migrations". */
const MIGRATION_LOCK_ID = 7_262_001;

/**
 * Make production migrations safe when several processes start at once.
 *
 * `next build` renders pages in several workers and each one starts Payload, so on an empty
 * database they all try to apply the same migration at the same time and one fails.
 * Each migration therefore takes a database lock first; a process that waited re-checks
 * whether another process already applied it and, if so, does nothing.
 *
 * (Payload records the migration row itself after `up` returns, so the existing row is
 * removed first to avoid a duplicate.)
 */
export function runOnce(list: PgMigration[]): Migration[] {
  const wrapped = list.map((migration) => ({
    ...migration,
    async up(args: MigrateUpArgs) {
      await args.db.execute(sql`SELECT pg_advisory_xact_lock(${MIGRATION_LOCK_ID})`);

      const table = await args.db.execute(
        sql`SELECT to_regclass('public.payload_migrations') AS name`,
      );
      if (table.rows[0]?.name) {
        const applied = await args.db.execute(
          sql`DELETE FROM payload_migrations WHERE name = ${migration.name} RETURNING id`,
        );
        if (applied.rows.length > 0) return;
      }

      await migration.up(args);
    },
  }));
  return wrapped as unknown as Migration[];
}
