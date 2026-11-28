import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_awards_category" ADD VALUE 'Chiller Awards';
  ALTER TYPE "public"."enum_awards_category" ADD VALUE 'Split & Room AC Awards';
  ALTER TYPE "public"."enum_awards_category" ADD VALUE 'Industry & Community';
  ALTER TYPE "public"."enum__awards_v_version_category" ADD VALUE 'Chiller Awards';
  ALTER TYPE "public"."enum__awards_v_version_category" ADD VALUE 'Split & Room AC Awards';
  ALTER TYPE "public"."enum__awards_v_version_category" ADD VALUE 'Industry & Community';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // PostgreSQL cannot drop a value from an enum type; the extra award categories are left in place.
}
