import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "page_seo" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"home_title" varchar,
  	"home_description" varchar,
  	"about_title" varchar,
  	"about_description" varchar,
  	"blog_title" varchar,
  	"blog_description" varchar,
  	"career_title" varchar,
  	"career_description" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_page_seo_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_home_title" varchar,
  	"version_home_description" varchar,
  	"version_about_title" varchar,
  	"version_about_description" varchar,
  	"version_blog_title" varchar,
  	"version_blog_description" varchar,
  	"version_career_title" varchar,
  	"version_career_description" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE INDEX "_page_seo_v_created_at_idx" ON "_page_seo_v" USING btree ("created_at");
  CREATE INDEX "_page_seo_v_updated_at_idx" ON "_page_seo_v" USING btree ("updated_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "page_seo" CASCADE;
  DROP TABLE "_page_seo_v" CASCADE;`)
}
