import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Awards are now grouped by region: National / All India / South / Hyderabad / Rest.
 * Mirrors `AWARD_CATEGORIES` in `src/data/awards.ts`.
 *
 * ALTER TYPE ... ADD VALUE cannot be used (in an UPDATE) inside the same transaction that adds it,
 * so each enum is rebuilt instead: create the new type, convert the column with a CASE remap,
 * drop the old type, rename the new one. Everything is guarded so a missing table is skipped.
 */

const NEW_VALUES = [
  'National Awards',
  'All India Awards',
  'South Awards',
  'Hyderabad Region',
  'Rest of the Awards',
]

const OLD_VALUES = [
  'Featured Recognitions',
  'All India Awards',
  'VRV Awards',
  'Chiller Awards',
  'Split & Room AC Awards',
  'Industry & Community',
]

/** Snapshot of `awardsSection.items` (title, year, scope → category) taken for this migration. */
const AWARD_CATEGORY_BY_KEY: Array<[title: string, year: string, scope: string, category: string]> = [
  ['National Safety Day & Week Best Performance Award', '2026', 'Safety Excellence', 'National Awards'],
  ['All India Highest Chiller Sales Award', '2021', 'All India', 'All India Awards'],
  ['Highest Chiller Sales Award', '2020', 'All India', 'All India Awards'],
  ['Highest Service Quality Award for Ducted & Non-Ducted Splits', '2015', 'All India', 'All India Awards'],
  ['Daikin India Highest VRV Sales Performance Award', '2011–12', 'All India', 'All India Awards'],
  ['Daikin MD Club for Platinum Member', '2011–12', 'Platinum Member Tier', 'All India Awards'],
  ['Daikin India Outstanding VRV Sales Performance Award', '2010', 'All India', 'All India Awards'],
  ['Daikin MD Club — Platinum Member', '2008–09', 'Platinum Member Tier', 'All India Awards'],
  ['Highest Sales & Service Turnover Award', '2024', 'South Region', 'South Awards'],
  ['Highest Sales & Service Turnover Award', '2023', 'South Region', 'South Awards'],
  ['Highest Chiller Sales Award', '2023', 'South Region', 'South Awards'],
  ['Highest Chiller Sales Award', '2021', 'South Zone', 'South Awards'],
  ['Highest Quality & Project Management Award for VRV Systems', '2019', 'South Zone', 'South Awards'],
  ['Outstanding Chiller Sales Award', '2019', 'South Zone', 'South Awards'],
  ['Outstanding VRV Sales Award', '2023', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Outstanding RA Sales (Dealer) Award', '2020', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Outstanding VRV Sales Award', '2019', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Highest VRV Sales Award', '2018', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Outstanding VRV Sales Award', '2017', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Highest VRV Sales Award', '2015–16', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Highest Service Quality Award for Ducted & Non-Ducted Splits', '2015–16', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Highest Service Quality Award for Ducted & Non-Ducted Splits', '2015', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Highest Service Quality Award for Ducted & Non-Ducted Splits', '2014–15', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Highest VRV Sales Award', '2014–15', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Daikin India VRV Sales Performance Award', '2009', 'Hyderabad Branch', 'Hyderabad Region'],
  ['Power of Excellence — Quality Effort for VRV System', '2008–10', 'Hyderabad Region', 'Hyderabad Region'],
  ['Power of Excellence — Second Position, Ducted & Non-Ducted Splits', '2008–09', 'Hyderabad Region', 'Hyderabad Region'],
]

const lit = (value: string) => `'${value.replace(/'/g, "''")}'`
const enumList = (values: string[]) => values.map(lit).join(', ')

type Target = {
  table: string
  enumName: string
  /** Column holding the category. */
  column: string
  scopeColumn: string
  titleColumn: string
  yearColumn: string
}

const TARGETS: Target[] = [
  {
    table: 'awards',
    enumName: 'enum_awards_category',
    column: 'category',
    scopeColumn: 'scope',
    titleColumn: 'title',
    yearColumn: 'year',
  },
  {
    table: '_awards_v',
    enumName: 'enum__awards_v_version_category',
    column: 'version_category',
    scopeColumn: 'version_scope',
    titleColumn: 'version_title',
    yearColumn: 'version_year',
  },
]

/** Old category (+ scope) → new category. Anything unrecognised ends up in "Rest of the Awards". */
const upRemap = (t: Target) => `CASE
      WHEN "${t.column}"::text = 'All India Awards' THEN 'All India Awards'
      WHEN "${t.column}"::text = 'Industry & Community' THEN 'Rest of the Awards'
      WHEN "${t.scopeColumn}" ILIKE '%all india%' THEN 'All India Awards'
      WHEN "${t.scopeColumn}" ILIKE '%south%' THEN 'South Awards'
      WHEN "${t.scopeColumn}" ILIKE '%hyderabad%' THEN 'Hyderabad Region'
      WHEN "${t.column}"::text = 'Featured Recognitions' THEN 'National Awards'
      ELSE 'Rest of the Awards'
    END`

/** Best-effort inverse used by `down`. */
const downRemap = (t: Target) => `CASE "${t.column}"::text
      WHEN 'National Awards' THEN 'Featured Recognitions'
      WHEN 'All India Awards' THEN 'All India Awards'
      WHEN 'South Awards' THEN 'VRV Awards'
      WHEN 'Hyderabad Region' THEN 'Split & Room AC Awards'
      ELSE 'Industry & Community'
    END`

/** Rebuild one enum: create `<enum>_new`, convert the column, drop the old type, rename. */
const swapEnum = (t: Target, values: string[], remap: string) => `
  DO $$ BEGIN
    IF to_regclass('public.${t.table}') IS NOT NULL THEN
      CREATE TYPE "public"."${t.enumName}_new" AS ENUM(${enumList(values)});
      ALTER TABLE "public"."${t.table}" ALTER COLUMN "${t.column}" DROP DEFAULT;
      ALTER TABLE "public"."${t.table}" ALTER COLUMN "${t.column}" TYPE "public"."${t.enumName}_new"
        USING (${remap})::"public"."${t.enumName}_new";
      DROP TYPE "public"."${t.enumName}";
      ALTER TYPE "public"."${t.enumName}_new" RENAME TO "${t.enumName}";
      ALTER TABLE "public"."${t.table}" ALTER COLUMN "${t.column}" SET DEFAULT 'All India Awards';
    END IF;
  END $$;`

/** Re-apply the region from the static data, matched on title + year + scope (the seed's own key). */
const applyStaticCategories = (t: Target) => `
  DO $$ BEGIN
    IF to_regclass('public.${t.table}') IS NOT NULL THEN
      UPDATE "public"."${t.table}" AS a
      SET "${t.column}" = v.category::"public"."${t.enumName}"
      FROM (VALUES ${AWARD_CATEGORY_BY_KEY.map(
        ([title, year, scope, category]) => `(${lit(title)}, ${lit(year)}, ${lit(scope)}, ${lit(category)})`,
      ).join(', ')}) AS v(title, year, scope, category)
      WHERE a."${t.titleColumn}" = v.title AND a."${t.yearColumn}" = v.year AND a."${t.scopeColumn}" = v.scope;
    END IF;
  END $$;`

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // BNI awards are no longer shown: drop them (and their version history) first.
  await db.execute(
    sql.raw(`
  DO $$ BEGIN
    IF to_regclass('public._awards_v') IS NOT NULL THEN
      DELETE FROM "public"."_awards_v"
      WHERE "version_title" ILIKE '%BNI%' OR "version_title" ILIKE '%Best Referral Quality%';
    END IF;
    IF to_regclass('public.awards') IS NOT NULL THEN
      IF to_regclass('public._awards_v') IS NOT NULL THEN
        DELETE FROM "public"."_awards_v"
        WHERE "parent_id" IN (
          SELECT "id" FROM "public"."awards"
          WHERE "title" ILIKE '%BNI%' OR "title" ILIKE '%Best Referral Quality%'
        );
      END IF;
      DELETE FROM "public"."awards"
      WHERE "title" ILIKE '%BNI%' OR "title" ILIKE '%Best Referral Quality%';
    END IF;
  END $$;`),
  )

  for (const target of TARGETS) {
    await db.execute(sql.raw(swapEnum(target, NEW_VALUES, upRemap(target))))
    await db.execute(sql.raw(applyStaticCategories(target)))
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // Best-effort: restores the previous enum values; deleted BNI awards are not restored.
  for (const target of TARGETS) {
    await db.execute(sql.raw(swapEnum(target, OLD_VALUES, downRemap(target))))
  }
}
