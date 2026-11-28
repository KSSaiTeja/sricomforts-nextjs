import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_products_categories" AS ENUM('vrv-vrf', 'split-ac', 'ducted', 'chillers', 'commercial', 'residential');
  CREATE TYPE "public"."enum__products_v_version_categories" AS ENUM('vrv-vrf', 'split-ac', 'ducted', 'chillers', 'commercial', 'residential');
  CREATE TABLE "products_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_products_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "products_variants_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "products_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"tagline" varchar
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"tagline" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"is_new_launch" boolean DEFAULT false,
  	"href" varchar NOT NULL,
  	"has_shop_link" boolean DEFAULT false,
  	"shop_href" varchar,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_products_v_version_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__products_v_version_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_products_v_version_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_variants_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"tagline" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_tagline" varchar NOT NULL,
  	"version_image_media_id" integer,
  	"version_image_alt" varchar,
  	"version_is_new_launch" boolean DEFAULT false,
  	"version_href" varchar NOT NULL,
  	"version_has_shop_link" boolean DEFAULT false,
  	"version_shop_href" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_page_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"poster_media_id" integer,
  	"poster_alt" varchar
  );
  
  CREATE TABLE "home_page_form_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_form_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_form_help_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "_home_page_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"poster_media_id" integer,
  	"poster_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_page_v_version_form_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_page_v_version_form_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_page_v_version_form_help_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "products_id" integer;
  ALTER TABLE "home_page" ADD COLUMN "products_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "products_title" varchar;
  ALTER TABLE "home_page" ADD COLUMN "products_view_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "products_shop_label" varchar;
  ALTER TABLE "home_page" ADD COLUMN "form_subtitle" varchar;
  ALTER TABLE "home_page" ADD COLUMN "form_trusted" varchar;
  ALTER TABLE "home_page" ADD COLUMN "form_success_message" varchar;
  ALTER TABLE "home_page" ADD COLUMN "show_logo_wall" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_products" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_stats" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_bridge" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_how_it_works" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_projects" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_testimonials" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_awards" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "show_contact_form" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_products_label" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_products_title" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_products_view_label" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_products_shop_label" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_form_subtitle" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_form_trusted" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_form_success_message" varchar;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_logo_wall" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_products" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_stats" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_bridge" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_how_it_works" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_projects" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_testimonials" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_awards" boolean DEFAULT true;
  ALTER TABLE "_home_page_v" ADD COLUMN "version_show_contact_form" boolean DEFAULT true;
  ALTER TABLE "products_categories" ADD CONSTRAINT "products_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_specs" ADD CONSTRAINT "products_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_variants_specs" ADD CONSTRAINT "products_variants_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_categories" ADD CONSTRAINT "_products_v_version_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_specs" ADD CONSTRAINT "_products_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_variants_specs" ADD CONSTRAINT "_products_v_version_variants_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_variants" ADD CONSTRAINT "_products_v_version_variants_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_variants" ADD CONSTRAINT "_products_v_version_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_image_media_id_media_id_fk" FOREIGN KEY ("version_image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_steps" ADD CONSTRAINT "home_page_steps_poster_media_id_media_id_fk" FOREIGN KEY ("poster_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_steps" ADD CONSTRAINT "home_page_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_form_title" ADD CONSTRAINT "home_page_form_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_form_bullets" ADD CONSTRAINT "home_page_form_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_form_help_options" ADD CONSTRAINT "home_page_form_help_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_steps" ADD CONSTRAINT "_home_page_v_version_steps_poster_media_id_media_id_fk" FOREIGN KEY ("poster_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_steps" ADD CONSTRAINT "_home_page_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_form_title" ADD CONSTRAINT "_home_page_v_version_form_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_form_bullets" ADD CONSTRAINT "_home_page_v_version_form_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_form_help_options" ADD CONSTRAINT "_home_page_v_version_form_help_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_categories_order_idx" ON "products_categories" USING btree ("order");
  CREATE INDEX "products_categories_parent_idx" ON "products_categories" USING btree ("parent_id");
  CREATE INDEX "products_specs_order_idx" ON "products_specs" USING btree ("_order");
  CREATE INDEX "products_specs_parent_id_idx" ON "products_specs" USING btree ("_parent_id");
  CREATE INDEX "products_variants_specs_order_idx" ON "products_variants_specs" USING btree ("_order");
  CREATE INDEX "products_variants_specs_parent_id_idx" ON "products_variants_specs" USING btree ("_parent_id");
  CREATE INDEX "products_variants_order_idx" ON "products_variants" USING btree ("_order");
  CREATE INDEX "products_variants_parent_id_idx" ON "products_variants" USING btree ("_parent_id");
  CREATE INDEX "products_variants_image_image_media_idx" ON "products_variants" USING btree ("image_media_id");
  CREATE INDEX "products_image_image_media_idx" ON "products" USING btree ("image_media_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "_products_v_version_categories_order_idx" ON "_products_v_version_categories" USING btree ("order");
  CREATE INDEX "_products_v_version_categories_parent_idx" ON "_products_v_version_categories" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_specs_order_idx" ON "_products_v_version_specs" USING btree ("_order");
  CREATE INDEX "_products_v_version_specs_parent_id_idx" ON "_products_v_version_specs" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_variants_specs_order_idx" ON "_products_v_version_variants_specs" USING btree ("_order");
  CREATE INDEX "_products_v_version_variants_specs_parent_id_idx" ON "_products_v_version_variants_specs" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_variants_order_idx" ON "_products_v_version_variants" USING btree ("_order");
  CREATE INDEX "_products_v_version_variants_parent_id_idx" ON "_products_v_version_variants" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_variants_image_image_media_idx" ON "_products_v_version_variants" USING btree ("image_media_id");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_image_version_image_media_idx" ON "_products_v" USING btree ("version_image_media_id");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "home_page_steps_order_idx" ON "home_page_steps" USING btree ("_order");
  CREATE INDEX "home_page_steps_parent_id_idx" ON "home_page_steps" USING btree ("_parent_id");
  CREATE INDEX "home_page_steps_poster_poster_media_idx" ON "home_page_steps" USING btree ("poster_media_id");
  CREATE INDEX "home_page_form_title_order_idx" ON "home_page_form_title" USING btree ("_order");
  CREATE INDEX "home_page_form_title_parent_id_idx" ON "home_page_form_title" USING btree ("_parent_id");
  CREATE INDEX "home_page_form_bullets_order_idx" ON "home_page_form_bullets" USING btree ("_order");
  CREATE INDEX "home_page_form_bullets_parent_id_idx" ON "home_page_form_bullets" USING btree ("_parent_id");
  CREATE INDEX "home_page_form_help_options_order_idx" ON "home_page_form_help_options" USING btree ("_order");
  CREATE INDEX "home_page_form_help_options_parent_id_idx" ON "home_page_form_help_options" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_steps_order_idx" ON "_home_page_v_version_steps" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_steps_parent_id_idx" ON "_home_page_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_steps_poster_poster_media_idx" ON "_home_page_v_version_steps" USING btree ("poster_media_id");
  CREATE INDEX "_home_page_v_version_form_title_order_idx" ON "_home_page_v_version_form_title" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_form_title_parent_id_idx" ON "_home_page_v_version_form_title" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_form_bullets_order_idx" ON "_home_page_v_version_form_bullets" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_form_bullets_parent_id_idx" ON "_home_page_v_version_form_bullets" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_form_help_options_order_idx" ON "_home_page_v_version_form_help_options" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_form_help_options_parent_id_idx" ON "_home_page_v_version_form_help_options" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_specs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_variants_specs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_variants" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_specs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_variants_specs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_variants" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page_form_title" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page_form_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page_form_help_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_page_v_version_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_page_v_version_form_title" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_page_v_version_form_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_page_v_version_form_help_options" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_categories" CASCADE;
  DROP TABLE "products_specs" CASCADE;
  DROP TABLE "products_variants_specs" CASCADE;
  DROP TABLE "products_variants" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "_products_v_version_categories" CASCADE;
  DROP TABLE "_products_v_version_specs" CASCADE;
  DROP TABLE "_products_v_version_variants_specs" CASCADE;
  DROP TABLE "_products_v_version_variants" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "home_page_steps" CASCADE;
  DROP TABLE "home_page_form_title" CASCADE;
  DROP TABLE "home_page_form_bullets" CASCADE;
  DROP TABLE "home_page_form_help_options" CASCADE;
  DROP TABLE "_home_page_v_version_steps" CASCADE;
  DROP TABLE "_home_page_v_version_form_title" CASCADE;
  DROP TABLE "_home_page_v_version_form_bullets" CASCADE;
  DROP TABLE "_home_page_v_version_form_help_options" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_products_fk";
  
  DROP INDEX "payload_locked_documents_rels_products_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "products_id";
  ALTER TABLE "home_page" DROP COLUMN "products_label";
  ALTER TABLE "home_page" DROP COLUMN "products_title";
  ALTER TABLE "home_page" DROP COLUMN "products_view_label";
  ALTER TABLE "home_page" DROP COLUMN "products_shop_label";
  ALTER TABLE "home_page" DROP COLUMN "form_subtitle";
  ALTER TABLE "home_page" DROP COLUMN "form_trusted";
  ALTER TABLE "home_page" DROP COLUMN "form_success_message";
  ALTER TABLE "home_page" DROP COLUMN "show_logo_wall";
  ALTER TABLE "home_page" DROP COLUMN "show_products";
  ALTER TABLE "home_page" DROP COLUMN "show_stats";
  ALTER TABLE "home_page" DROP COLUMN "show_bridge";
  ALTER TABLE "home_page" DROP COLUMN "show_how_it_works";
  ALTER TABLE "home_page" DROP COLUMN "show_projects";
  ALTER TABLE "home_page" DROP COLUMN "show_testimonials";
  ALTER TABLE "home_page" DROP COLUMN "show_awards";
  ALTER TABLE "home_page" DROP COLUMN "show_contact_form";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_products_label";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_products_title";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_products_view_label";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_products_shop_label";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_form_subtitle";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_form_trusted";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_form_success_message";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_logo_wall";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_products";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_stats";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_bridge";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_how_it_works";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_projects";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_testimonials";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_awards";
  ALTER TABLE "_home_page_v" DROP COLUMN "version_show_contact_form";
  DROP TYPE "public"."enum_products_categories";
  DROP TYPE "public"."enum__products_v_version_categories";`)
}
