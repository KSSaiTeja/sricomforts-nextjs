import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_jobs_employment_type" AS ENUM('Full-time', 'Part-time', 'Contract', 'Internship');
  CREATE TYPE "public"."enum__jobs_v_version_employment_type" AS ENUM('Full-time', 'Part-time', 'Contract', 'Internship');
  CREATE TYPE "public"."enum_team_members_division" AS ENUM('executive', 'projects', 'service', 'sales', 'operations');
  CREATE TYPE "public"."enum__team_members_v_version_division" AS ENUM('executive', 'projects', 'service', 'sales', 'operations');
  CREATE TYPE "public"."enum_awards_category" AS ENUM('Featured Recognitions', 'All India Awards', 'VRV Awards');
  CREATE TYPE "public"."enum__awards_v_version_category" AS ENUM('Featured Recognitions', 'All India Awards', 'VRV Awards');
  CREATE TYPE "public"."enum_footer_networks_network" AS ENUM('facebook', 'twitter', 'instagram', 'linkedin');
  CREATE TYPE "public"."enum__footer_v_version_networks_network" AS ENUM('facebook', 'twitter', 'instagram', 'linkedin');
  CREATE TYPE "public"."enum_contact_page_ways_cards_kind" AS ENUM('link', 'action', 'subscribe');
  CREATE TYPE "public"."enum_contact_page_ways_cards_theme" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_contact_page_ways_cards_icon" AS ENUM('none', 'download', 'phone', 'amc');
  CREATE TYPE "public"."enum__contact_page_v_version_ways_cards_kind" AS ENUM('link', 'action', 'subscribe');
  CREATE TYPE "public"."enum__contact_page_v_version_ways_cards_theme" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__contact_page_v_version_ways_cards_icon" AS ENUM('none', 'download', 'phone', 'amc');
  CREATE TYPE "public"."enum_about_page_divisions_division" AS ENUM('executive', 'projects', 'service', 'sales', 'operations');
  CREATE TYPE "public"."enum__about_page_v_version_divisions_division" AS ENUM('executive', 'projects', 'service', 'sales', 'operations');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "blog_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_blog_categories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_label" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "blog_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"category_id" integer NOT NULL,
  	"published_date" timestamp(3) with time zone NOT NULL,
  	"excerpt" varchar NOT NULL,
  	"cover_image_id" integer NOT NULL,
  	"body" jsonb NOT NULL,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_blog_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_category_id" integer NOT NULL,
  	"version_published_date" timestamp(3) with time zone NOT NULL,
  	"version_excerpt" varchar NOT NULL,
  	"version_cover_image_id" integer NOT NULL,
  	"version_body" jsonb NOT NULL,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"department" varchar NOT NULL,
  	"employment_type" "enum_jobs_employment_type" DEFAULT 'Full-time' NOT NULL,
  	"location" varchar NOT NULL,
  	"description" varchar,
  	"is_open" boolean DEFAULT true,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_jobs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_department" varchar NOT NULL,
  	"version_employment_type" "enum__jobs_v_version_employment_type" DEFAULT 'Full-time' NOT NULL,
  	"version_location" varchar NOT NULL,
  	"version_description" varchar,
  	"version_is_open" boolean DEFAULT true,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "service_pages_hero_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "service_pages_dark_intro_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "service_pages_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "service_pages_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tab_label" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "service_pages_value_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"copy" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "service_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"page_name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"hero_label" varchar,
  	"hero_title" varchar NOT NULL,
  	"dark_intro_title" varchar NOT NULL,
  	"breakdown_title" varchar NOT NULL,
  	"carousel_label" varchar,
  	"carousel_title" varchar NOT NULL,
  	"carousel_copy" varchar,
  	"value_title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_service_pages_v_version_hero_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_service_pages_v_version_dark_intro_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_service_pages_v_version_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_service_pages_v_version_carousel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tab_label" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_service_pages_v_version_value_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"copy" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_service_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_page_name" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_hero_label" varchar,
  	"version_hero_title" varchar NOT NULL,
  	"version_dark_intro_title" varchar NOT NULL,
  	"version_breakdown_title" varchar NOT NULL,
  	"version_carousel_label" varchar,
  	"version_carousel_title" varchar NOT NULL,
  	"version_carousel_copy" varchar,
  	"version_value_title" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "solution_pages_hero_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "solution_pages_problem_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "solution_pages_value_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"copy" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "solution_pages_features_items_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "solution_pages_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "solution_pages_use_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "solution_pages_case_study_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "solution_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"page_name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"hero_label" varchar,
  	"hero_title" varchar NOT NULL,
  	"problem_label" varchar,
  	"problem_title" varchar NOT NULL,
  	"solution_intro_label" varchar,
  	"solution_intro_title" varchar NOT NULL,
  	"value_title" varchar NOT NULL,
  	"features_title" varchar NOT NULL,
  	"use_cases_label" varchar,
  	"use_cases_title" varchar NOT NULL,
  	"case_study_label" varchar,
  	"case_study_title" varchar NOT NULL,
  	"case_study_description" varchar NOT NULL,
  	"case_study_quote" varchar NOT NULL,
  	"case_study_cta_label" varchar,
  	"case_study_cta_href" varchar,
  	"case_study_logo_media_id" integer,
  	"case_study_logo_alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_solution_pages_v_version_hero_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v_version_problem_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v_version_value_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"copy" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v_version_features_items_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v_version_features_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v_version_use_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v_version_case_study_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_solution_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_page_name" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_hero_label" varchar,
  	"version_hero_title" varchar NOT NULL,
  	"version_problem_label" varchar,
  	"version_problem_title" varchar NOT NULL,
  	"version_solution_intro_label" varchar,
  	"version_solution_intro_title" varchar NOT NULL,
  	"version_value_title" varchar NOT NULL,
  	"version_features_title" varchar NOT NULL,
  	"version_use_cases_label" varchar,
  	"version_use_cases_title" varchar NOT NULL,
  	"version_case_study_label" varchar,
  	"version_case_study_title" varchar NOT NULL,
  	"version_case_study_description" varchar NOT NULL,
  	"version_case_study_quote" varchar NOT NULL,
  	"version_case_study_cta_label" varchar,
  	"version_case_study_cta_href" varchar,
  	"version_case_study_logo_media_id" integer,
  	"version_case_study_logo_alt" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "team_members_bio" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"badge" varchar,
  	"division" "enum_team_members_division" DEFAULT 'projects' NOT NULL,
  	"is_lead" boolean DEFAULT false,
  	"photo_id" integer NOT NULL,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_team_members_v_version_bio" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_team_members_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_role" varchar NOT NULL,
  	"version_badge" varchar,
  	"version_division" "enum__team_members_v_version_division" DEFAULT 'projects' NOT NULL,
  	"version_is_lead" boolean DEFAULT false,
  	"version_photo_id" integer NOT NULL,
  	"version_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"badge" varchar,
  	"headline" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"rating" numeric DEFAULT 5 NOT NULL,
  	"photo_id" integer,
  	"document_id" integer,
  	"document_label" varchar,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_testimonials_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_role" varchar NOT NULL,
  	"version_company" varchar NOT NULL,
  	"version_badge" varchar,
  	"version_headline" varchar NOT NULL,
  	"version_body" varchar NOT NULL,
  	"version_rating" numeric DEFAULT 5 NOT NULL,
  	"version_photo_id" integer,
  	"version_document_id" integer,
  	"version_document_label" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "awards" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"year" varchar NOT NULL,
  	"category" "enum_awards_category" DEFAULT 'All India Awards' NOT NULL,
  	"presenter" varchar NOT NULL,
  	"event" varchar NOT NULL,
  	"scope" varchar NOT NULL,
  	"recipient" varchar NOT NULL,
  	"citation" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer NOT NULL,
  	"image_alt" varchar,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_awards_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar NOT NULL,
  	"version_year" varchar NOT NULL,
  	"version_category" "enum__awards_v_version_category" DEFAULT 'All India Awards' NOT NULL,
  	"version_presenter" varchar NOT NULL,
  	"version_event" varchar NOT NULL,
  	"version_scope" varchar NOT NULL,
  	"version_recipient" varchar NOT NULL,
  	"version_citation" varchar NOT NULL,
  	"version_description" varchar NOT NULL,
  	"version_image_media_id" integer NOT NULL,
  	"version_image_alt" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"blog_categories_id" integer,
  	"blog_posts_id" integer,
  	"jobs_id" integer,
  	"service_pages_id" integer,
  	"solution_pages_id" integer,
  	"team_members_id" integer,
  	"testimonials_id" integer,
  	"awards_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone_display" varchar NOT NULL,
  	"phone_href" varchar NOT NULL,
  	"contact_href" varchar DEFAULT '/contact' NOT NULL,
  	"service_request_href" varchar DEFAULT '/services/service-request' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_phone_display" varchar NOT NULL,
  	"version_phone_href" varchar NOT NULL,
  	"version_contact_href" varchar DEFAULT '/contact' NOT NULL,
  	"version_service_request_href" varchar DEFAULT '/services/service-request' NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "navigation_items_sections_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_items_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_navigation_v_version_items_sections_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_items_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "footer_credentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "footer_technology_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_service_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_company_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_networks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"network" "enum_footer_networks_network" NOT NULL
  );
  
  CREATE TABLE "footer_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"office_id" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"address" varchar NOT NULL,
  	"maps_url" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"cta_label" varchar NOT NULL,
  	"cta_href" varchar NOT NULL,
  	"contact_label" varchar NOT NULL,
  	"contact_href" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_phone_href" varchar NOT NULL,
  	"contact_text" varchar NOT NULL,
  	"copyright" varchar NOT NULL,
  	"credits_byline" varchar,
  	"credits_href" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_footer_v_version_credentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"line" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_technology_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_service_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_company_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_networks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"network" "enum__footer_v_version_networks_network" NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"office_id" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"address" varchar NOT NULL,
  	"maps_url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar NOT NULL,
  	"version_cta_label" varchar NOT NULL,
  	"version_cta_href" varchar NOT NULL,
  	"version_contact_label" varchar NOT NULL,
  	"version_contact_href" varchar NOT NULL,
  	"version_contact_phone" varchar NOT NULL,
  	"version_contact_phone_href" varchar NOT NULL,
  	"version_contact_text" varchar NOT NULL,
  	"version_copyright" varchar NOT NULL,
  	"version_credits_byline" varchar,
  	"version_credits_href" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "careers_page_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "careers_page_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "careers_page_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "careers_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"culture_label" varchar DEFAULT 'Our Culture' NOT NULL,
  	"headline_lead" varchar NOT NULL,
  	"headline_strong" varchar,
  	"headline_tail" varchar,
  	"job_board_heading" varchar NOT NULL,
  	"apply_email" varchar NOT NULL,
  	"apply_intro" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_careers_page_v_version_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_page_v_version_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_page_v_version_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_careers_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_culture_label" varchar DEFAULT 'Our Culture' NOT NULL,
  	"version_headline_lead" varchar NOT NULL,
  	"version_headline_strong" varchar,
  	"version_headline_tail" varchar,
  	"version_job_board_heading" varchar NOT NULL,
  	"version_apply_email" varchar NOT NULL,
  	"version_apply_intro" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contact_page_form_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_form_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_form_help_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_ways_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_contact_page_ways_cards_kind" DEFAULT 'link' NOT NULL,
  	"theme" "enum_contact_page_ways_cards_theme" DEFAULT 'light' NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"icon" "enum_contact_page_ways_cards_icon" DEFAULT 'none',
  	"href" varchar,
  	"open_in_new_tab" boolean DEFAULT false,
  	"aria_label" varchar,
  	"email_label" varchar,
  	"email_placeholder" varchar,
  	"submit_label" varchar,
  	"success_message" varchar
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_subtitle" varchar NOT NULL,
  	"form_trusted" varchar,
  	"form_success_message" varchar NOT NULL,
  	"map_eyebrow" varchar NOT NULL,
  	"map_title" varchar NOT NULL,
  	"map_directions_label" varchar,
  	"map_embed_url" varchar NOT NULL,
  	"map_iframe_title" varchar NOT NULL,
  	"promo_eyebrow" varchar NOT NULL,
  	"promo_title" varchar NOT NULL,
  	"promo_email_label" varchar,
  	"promo_email_placeholder" varchar,
  	"promo_submit_label" varchar,
  	"promo_success_message" varchar,
  	"promo_image_id" integer,
  	"promo_asset_url" varchar NOT NULL,
  	"ways_eyebrow" varchar NOT NULL,
  	"ways_title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_contact_page_v_version_form_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contact_page_v_version_form_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contact_page_v_version_form_help_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contact_page_v_version_ways_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__contact_page_v_version_ways_cards_kind" DEFAULT 'link' NOT NULL,
  	"theme" "enum__contact_page_v_version_ways_cards_theme" DEFAULT 'light' NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"icon" "enum__contact_page_v_version_ways_cards_icon" DEFAULT 'none',
  	"href" varchar,
  	"open_in_new_tab" boolean DEFAULT false,
  	"aria_label" varchar,
  	"email_label" varchar,
  	"email_placeholder" varchar,
  	"submit_label" varchar,
  	"success_message" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contact_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_form_subtitle" varchar NOT NULL,
  	"version_form_trusted" varchar,
  	"version_form_success_message" varchar NOT NULL,
  	"version_map_eyebrow" varchar NOT NULL,
  	"version_map_title" varchar NOT NULL,
  	"version_map_directions_label" varchar,
  	"version_map_embed_url" varchar NOT NULL,
  	"version_map_iframe_title" varchar NOT NULL,
  	"version_promo_eyebrow" varchar NOT NULL,
  	"version_promo_title" varchar NOT NULL,
  	"version_promo_email_label" varchar,
  	"version_promo_email_placeholder" varchar,
  	"version_promo_submit_label" varchar,
  	"version_promo_success_message" varchar,
  	"version_promo_image_id" integer,
  	"version_promo_asset_url" varchar NOT NULL,
  	"version_ways_eyebrow" varchar NOT NULL,
  	"version_ways_title" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "about_page_work_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "about_page_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_team_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_divisions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"division" "enum_about_page_divisions_division" NOT NULL,
  	"tier_number" varchar,
  	"tier_name" varchar NOT NULL,
  	"title" varchar,
  	"tagline" varchar
  );
  
  CREATE TABLE "about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_tag" varchar NOT NULL,
  	"hero_title_lead" varchar NOT NULL,
  	"hero_title_mid" varchar NOT NULL,
  	"hero_title_highlight" varchar NOT NULL,
  	"hero_body" varchar NOT NULL,
  	"hero_poster_media_id" integer,
  	"hero_poster_alt" varchar,
  	"story_label" varchar NOT NULL,
  	"story_title" varchar NOT NULL,
  	"story_title_accent" varchar,
  	"story_lead" varchar NOT NULL,
  	"values_label" varchar,
  	"team_label" varchar,
  	"team_title" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_about_page_v_version_work_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_story_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_team_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v_version_divisions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"division" "enum__about_page_v_version_divisions_division" NOT NULL,
  	"tier_number" varchar,
  	"tier_name" varchar NOT NULL,
  	"title" varchar,
  	"tagline" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_tag" varchar NOT NULL,
  	"version_hero_title_lead" varchar NOT NULL,
  	"version_hero_title_mid" varchar NOT NULL,
  	"version_hero_title_highlight" varchar NOT NULL,
  	"version_hero_body" varchar NOT NULL,
  	"version_hero_poster_media_id" integer,
  	"version_hero_poster_alt" varchar,
  	"version_story_label" varchar NOT NULL,
  	"version_story_title" varchar NOT NULL,
  	"version_story_title_accent" varchar,
  	"version_story_lead" varchar NOT NULL,
  	"version_values_label" varchar,
  	"version_team_label" varchar,
  	"version_team_title" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_page_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sector" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"location" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar
  );
  
  CREATE TABLE "home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"bridge_title" varchar NOT NULL,
  	"industry_label" varchar,
  	"industry_title" varchar NOT NULL,
  	"logo_wall_intro" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_home_page_v_version_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sector" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"location" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"image_media_id" integer,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_bridge_title" varchar NOT NULL,
  	"version_industry_label" varchar,
  	"version_industry_title" varchar NOT NULL,
  	"version_logo_wall_intro" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "shared_sections_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"accent" varchar,
  	"body" varchar NOT NULL
  );
  
  CREATE TABLE "shared_sections_experience_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "shared_sections" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"testimonials_label" varchar,
  	"testimonials_title" varchar NOT NULL,
  	"testimonials_subtitle" varchar,
  	"testimonials_cta_prompt" varchar,
  	"testimonials_cta_label" varchar,
  	"testimonials_cta_href" varchar,
  	"experience_years" varchar NOT NULL,
  	"experience_years_label" varchar,
  	"experience_image_media_id" integer,
  	"experience_image_alt" varchar,
  	"experience_title_lead" varchar,
  	"experience_title_accent" varchar,
  	"experience_body" varchar,
  	"awards_label" varchar,
  	"awards_title_lead" varchar,
  	"awards_title_accent" varchar,
  	"awards_title_trail" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_shared_sections_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"accent" varchar,
  	"body" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_shared_sections_v_version_experience_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_shared_sections_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_testimonials_label" varchar,
  	"version_testimonials_title" varchar NOT NULL,
  	"version_testimonials_subtitle" varchar,
  	"version_testimonials_cta_prompt" varchar,
  	"version_testimonials_cta_label" varchar,
  	"version_testimonials_cta_href" varchar,
  	"version_experience_years" varchar NOT NULL,
  	"version_experience_years_label" varchar,
  	"version_experience_image_media_id" integer,
  	"version_experience_image_alt" varchar,
  	"version_experience_title_lead" varchar,
  	"version_experience_title_accent" varchar,
  	"version_experience_body" varchar,
  	"version_awards_label" varchar,
  	"version_awards_title_lead" varchar,
  	"version_awards_title_accent" varchar,
  	"version_awards_title_trail" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_categories_v" ADD CONSTRAINT "_blog_categories_v_parent_id_blog_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."blog_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_category_id_blog_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."blog_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_parent_id_blog_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_version_category_id_blog_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."blog_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_jobs_v" ADD CONSTRAINT "_jobs_v_parent_id_jobs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."jobs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_pages_hero_paragraphs" ADD CONSTRAINT "service_pages_hero_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_dark_intro_paragraphs" ADD CONSTRAINT "service_pages_dark_intro_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_features" ADD CONSTRAINT "service_pages_features_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_pages_features" ADD CONSTRAINT "service_pages_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_carousel_items" ADD CONSTRAINT "service_pages_carousel_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_pages_carousel_items" ADD CONSTRAINT "service_pages_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_value_cards" ADD CONSTRAINT "service_pages_value_cards_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "service_pages_value_cards" ADD CONSTRAINT "service_pages_value_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_hero_paragraphs" ADD CONSTRAINT "_service_pages_v_version_hero_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_dark_intro_paragraphs" ADD CONSTRAINT "_service_pages_v_version_dark_intro_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_features" ADD CONSTRAINT "_service_pages_v_version_features_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_features" ADD CONSTRAINT "_service_pages_v_version_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_carousel_items" ADD CONSTRAINT "_service_pages_v_version_carousel_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_carousel_items" ADD CONSTRAINT "_service_pages_v_version_carousel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_value_cards" ADD CONSTRAINT "_service_pages_v_version_value_cards_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_service_pages_v_version_value_cards" ADD CONSTRAINT "_service_pages_v_version_value_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_service_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_service_pages_v" ADD CONSTRAINT "_service_pages_v_parent_id_service_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."service_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solution_pages_hero_paragraphs" ADD CONSTRAINT "solution_pages_hero_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages_problem_items" ADD CONSTRAINT "solution_pages_problem_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solution_pages_problem_items" ADD CONSTRAINT "solution_pages_problem_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages_value_cards" ADD CONSTRAINT "solution_pages_value_cards_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solution_pages_value_cards" ADD CONSTRAINT "solution_pages_value_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages_features_items_metrics" ADD CONSTRAINT "solution_pages_features_items_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages_features_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages_features_items" ADD CONSTRAINT "solution_pages_features_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solution_pages_features_items" ADD CONSTRAINT "solution_pages_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages_use_cases_items" ADD CONSTRAINT "solution_pages_use_cases_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solution_pages_use_cases_items" ADD CONSTRAINT "solution_pages_use_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages_case_study_stats" ADD CONSTRAINT "solution_pages_case_study_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solution_pages" ADD CONSTRAINT "solution_pages_case_study_logo_media_id_media_id_fk" FOREIGN KEY ("case_study_logo_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_hero_paragraphs" ADD CONSTRAINT "_solution_pages_v_version_hero_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_problem_items" ADD CONSTRAINT "_solution_pages_v_version_problem_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_problem_items" ADD CONSTRAINT "_solution_pages_v_version_problem_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_value_cards" ADD CONSTRAINT "_solution_pages_v_version_value_cards_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_value_cards" ADD CONSTRAINT "_solution_pages_v_version_value_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_features_items_metrics" ADD CONSTRAINT "_solution_pages_v_version_features_items_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v_version_features_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_features_items" ADD CONSTRAINT "_solution_pages_v_version_features_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_features_items" ADD CONSTRAINT "_solution_pages_v_version_features_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_use_cases_items" ADD CONSTRAINT "_solution_pages_v_version_use_cases_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_use_cases_items" ADD CONSTRAINT "_solution_pages_v_version_use_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v_version_case_study_stats" ADD CONSTRAINT "_solution_pages_v_version_case_study_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_solution_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_solution_pages_v" ADD CONSTRAINT "_solution_pages_v_parent_id_solution_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."solution_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_solution_pages_v" ADD CONSTRAINT "_solution_pages_v_version_case_study_logo_media_id_media_id_fk" FOREIGN KEY ("version_case_study_logo_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members_bio" ADD CONSTRAINT "team_members_bio_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v_version_bio" ADD CONSTRAINT "_team_members_v_version_bio_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_members_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_parent_id_team_members_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_document_id_media_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_version_document_id_media_id_fk" FOREIGN KEY ("version_document_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "awards" ADD CONSTRAINT "awards_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_awards_v" ADD CONSTRAINT "_awards_v_parent_id_awards_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."awards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_awards_v" ADD CONSTRAINT "_awards_v_version_image_media_id_media_id_fk" FOREIGN KEY ("version_image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_categories_fk" FOREIGN KEY ("blog_categories_id") REFERENCES "public"."blog_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_solution_pages_fk" FOREIGN KEY ("solution_pages_id") REFERENCES "public"."solution_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_awards_fk" FOREIGN KEY ("awards_id") REFERENCES "public"."awards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_sections_links" ADD CONSTRAINT "navigation_items_sections_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_sections" ADD CONSTRAINT "navigation_items_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items_sections_links" ADD CONSTRAINT "_navigation_v_version_items_sections_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_items_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items_sections" ADD CONSTRAINT "_navigation_v_version_items_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items" ADD CONSTRAINT "_navigation_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_credentials" ADD CONSTRAINT "footer_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_technology_links" ADD CONSTRAINT "footer_technology_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_service_links" ADD CONSTRAINT "footer_service_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_company_links" ADD CONSTRAINT "footer_company_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_networks" ADD CONSTRAINT "footer_networks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_offices" ADD CONSTRAINT "footer_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_credentials" ADD CONSTRAINT "_footer_v_version_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_technology_links" ADD CONSTRAINT "_footer_v_version_technology_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_service_links" ADD CONSTRAINT "_footer_v_version_service_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_company_links" ADD CONSTRAINT "_footer_v_version_company_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_networks" ADD CONSTRAINT "_footer_v_version_networks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_offices" ADD CONSTRAINT "_footer_v_version_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page_paragraphs" ADD CONSTRAINT "careers_page_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page_locations" ADD CONSTRAINT "careers_page_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page_departments" ADD CONSTRAINT "careers_page_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page" ADD CONSTRAINT "careers_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_careers_page_v_version_paragraphs" ADD CONSTRAINT "_careers_page_v_version_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_page_v_version_locations" ADD CONSTRAINT "_careers_page_v_version_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_page_v_version_departments" ADD CONSTRAINT "_careers_page_v_version_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_page_v" ADD CONSTRAINT "_careers_page_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page_form_title" ADD CONSTRAINT "contact_page_form_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_form_bullets" ADD CONSTRAINT "contact_page_form_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_form_help_options" ADD CONSTRAINT "contact_page_form_help_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_ways_cards" ADD CONSTRAINT "contact_page_ways_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_promo_image_id_media_id_fk" FOREIGN KEY ("promo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v_version_form_title" ADD CONSTRAINT "_contact_page_v_version_form_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_page_v_version_form_bullets" ADD CONSTRAINT "_contact_page_v_version_form_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_page_v_version_form_help_options" ADD CONSTRAINT "_contact_page_v_version_form_help_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_page_v_version_ways_cards" ADD CONSTRAINT "_contact_page_v_version_ways_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_promo_image_id_media_id_fk" FOREIGN KEY ("version_promo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page_work_items" ADD CONSTRAINT "about_page_work_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page_work_items" ADD CONSTRAINT "about_page_work_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_story_paragraphs" ADD CONSTRAINT "about_page_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_values" ADD CONSTRAINT "about_page_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_team_intro" ADD CONSTRAINT "about_page_team_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_divisions" ADD CONSTRAINT "about_page_divisions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_poster_media_id_media_id_fk" FOREIGN KEY ("hero_poster_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_work_items" ADD CONSTRAINT "_about_page_v_version_work_items_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_work_items" ADD CONSTRAINT "_about_page_v_version_work_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_story_paragraphs" ADD CONSTRAINT "_about_page_v_version_story_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_values" ADD CONSTRAINT "_about_page_v_version_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_team_intro" ADD CONSTRAINT "_about_page_v_version_team_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v_version_divisions" ADD CONSTRAINT "_about_page_v_version_divisions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_page_v" ADD CONSTRAINT "_about_page_v_version_hero_poster_media_id_media_id_fk" FOREIGN KEY ("version_hero_poster_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_projects" ADD CONSTRAINT "home_page_projects_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_projects" ADD CONSTRAINT "home_page_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_projects" ADD CONSTRAINT "_home_page_v_version_projects_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_page_v_version_projects" ADD CONSTRAINT "_home_page_v_version_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_stats" ADD CONSTRAINT "shared_sections_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections_experience_stats" ADD CONSTRAINT "shared_sections_experience_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."shared_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shared_sections" ADD CONSTRAINT "shared_sections_experience_image_media_id_media_id_fk" FOREIGN KEY ("experience_image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_version_stats" ADD CONSTRAINT "_shared_sections_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v_version_experience_stats" ADD CONSTRAINT "_shared_sections_v_version_experience_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_shared_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shared_sections_v" ADD CONSTRAINT "_shared_sections_v_version_experience_image_media_id_media_id_fk" FOREIGN KEY ("version_experience_image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE UNIQUE INDEX "blog_categories_slug_idx" ON "blog_categories" USING btree ("slug");
  CREATE INDEX "blog_categories_updated_at_idx" ON "blog_categories" USING btree ("updated_at");
  CREATE INDEX "blog_categories_created_at_idx" ON "blog_categories" USING btree ("created_at");
  CREATE INDEX "_blog_categories_v_parent_idx" ON "_blog_categories_v" USING btree ("parent_id");
  CREATE INDEX "_blog_categories_v_version_version_slug_idx" ON "_blog_categories_v" USING btree ("version_slug");
  CREATE INDEX "_blog_categories_v_version_version_updated_at_idx" ON "_blog_categories_v" USING btree ("version_updated_at");
  CREATE INDEX "_blog_categories_v_version_version_created_at_idx" ON "_blog_categories_v" USING btree ("version_created_at");
  CREATE INDEX "_blog_categories_v_created_at_idx" ON "_blog_categories_v" USING btree ("created_at");
  CREATE INDEX "_blog_categories_v_updated_at_idx" ON "_blog_categories_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "blog_posts_slug_idx" ON "blog_posts" USING btree ("slug");
  CREATE INDEX "blog_posts_category_idx" ON "blog_posts" USING btree ("category_id");
  CREATE INDEX "blog_posts_cover_image_idx" ON "blog_posts" USING btree ("cover_image_id");
  CREATE INDEX "blog_posts_updated_at_idx" ON "blog_posts" USING btree ("updated_at");
  CREATE INDEX "blog_posts_created_at_idx" ON "blog_posts" USING btree ("created_at");
  CREATE INDEX "_blog_posts_v_parent_idx" ON "_blog_posts_v" USING btree ("parent_id");
  CREATE INDEX "_blog_posts_v_version_version_slug_idx" ON "_blog_posts_v" USING btree ("version_slug");
  CREATE INDEX "_blog_posts_v_version_version_category_idx" ON "_blog_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_blog_posts_v_version_version_cover_image_idx" ON "_blog_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_blog_posts_v_version_version_updated_at_idx" ON "_blog_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_blog_posts_v_version_version_created_at_idx" ON "_blog_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_blog_posts_v_created_at_idx" ON "_blog_posts_v" USING btree ("created_at");
  CREATE INDEX "_blog_posts_v_updated_at_idx" ON "_blog_posts_v" USING btree ("updated_at");
  CREATE INDEX "jobs_updated_at_idx" ON "jobs" USING btree ("updated_at");
  CREATE INDEX "jobs_created_at_idx" ON "jobs" USING btree ("created_at");
  CREATE INDEX "_jobs_v_parent_idx" ON "_jobs_v" USING btree ("parent_id");
  CREATE INDEX "_jobs_v_version_version_updated_at_idx" ON "_jobs_v" USING btree ("version_updated_at");
  CREATE INDEX "_jobs_v_version_version_created_at_idx" ON "_jobs_v" USING btree ("version_created_at");
  CREATE INDEX "_jobs_v_created_at_idx" ON "_jobs_v" USING btree ("created_at");
  CREATE INDEX "_jobs_v_updated_at_idx" ON "_jobs_v" USING btree ("updated_at");
  CREATE INDEX "service_pages_hero_paragraphs_order_idx" ON "service_pages_hero_paragraphs" USING btree ("_order");
  CREATE INDEX "service_pages_hero_paragraphs_parent_id_idx" ON "service_pages_hero_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "service_pages_dark_intro_paragraphs_order_idx" ON "service_pages_dark_intro_paragraphs" USING btree ("_order");
  CREATE INDEX "service_pages_dark_intro_paragraphs_parent_id_idx" ON "service_pages_dark_intro_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "service_pages_features_order_idx" ON "service_pages_features" USING btree ("_order");
  CREATE INDEX "service_pages_features_parent_id_idx" ON "service_pages_features" USING btree ("_parent_id");
  CREATE INDEX "service_pages_features_image_image_media_idx" ON "service_pages_features" USING btree ("image_media_id");
  CREATE INDEX "service_pages_carousel_items_order_idx" ON "service_pages_carousel_items" USING btree ("_order");
  CREATE INDEX "service_pages_carousel_items_parent_id_idx" ON "service_pages_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "service_pages_carousel_items_image_image_media_idx" ON "service_pages_carousel_items" USING btree ("image_media_id");
  CREATE INDEX "service_pages_value_cards_order_idx" ON "service_pages_value_cards" USING btree ("_order");
  CREATE INDEX "service_pages_value_cards_parent_id_idx" ON "service_pages_value_cards" USING btree ("_parent_id");
  CREATE INDEX "service_pages_value_cards_image_image_media_idx" ON "service_pages_value_cards" USING btree ("image_media_id");
  CREATE UNIQUE INDEX "service_pages_slug_idx" ON "service_pages" USING btree ("slug");
  CREATE INDEX "service_pages_updated_at_idx" ON "service_pages" USING btree ("updated_at");
  CREATE INDEX "service_pages_created_at_idx" ON "service_pages" USING btree ("created_at");
  CREATE INDEX "_service_pages_v_version_hero_paragraphs_order_idx" ON "_service_pages_v_version_hero_paragraphs" USING btree ("_order");
  CREATE INDEX "_service_pages_v_version_hero_paragraphs_parent_id_idx" ON "_service_pages_v_version_hero_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_service_pages_v_version_dark_intro_paragraphs_order_idx" ON "_service_pages_v_version_dark_intro_paragraphs" USING btree ("_order");
  CREATE INDEX "_service_pages_v_version_dark_intro_paragraphs_parent_id_idx" ON "_service_pages_v_version_dark_intro_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_service_pages_v_version_features_order_idx" ON "_service_pages_v_version_features" USING btree ("_order");
  CREATE INDEX "_service_pages_v_version_features_parent_id_idx" ON "_service_pages_v_version_features" USING btree ("_parent_id");
  CREATE INDEX "_service_pages_v_version_features_image_image_media_idx" ON "_service_pages_v_version_features" USING btree ("image_media_id");
  CREATE INDEX "_service_pages_v_version_carousel_items_order_idx" ON "_service_pages_v_version_carousel_items" USING btree ("_order");
  CREATE INDEX "_service_pages_v_version_carousel_items_parent_id_idx" ON "_service_pages_v_version_carousel_items" USING btree ("_parent_id");
  CREATE INDEX "_service_pages_v_version_carousel_items_image_image_medi_idx" ON "_service_pages_v_version_carousel_items" USING btree ("image_media_id");
  CREATE INDEX "_service_pages_v_version_value_cards_order_idx" ON "_service_pages_v_version_value_cards" USING btree ("_order");
  CREATE INDEX "_service_pages_v_version_value_cards_parent_id_idx" ON "_service_pages_v_version_value_cards" USING btree ("_parent_id");
  CREATE INDEX "_service_pages_v_version_value_cards_image_image_media_idx" ON "_service_pages_v_version_value_cards" USING btree ("image_media_id");
  CREATE INDEX "_service_pages_v_parent_idx" ON "_service_pages_v" USING btree ("parent_id");
  CREATE INDEX "_service_pages_v_version_version_slug_idx" ON "_service_pages_v" USING btree ("version_slug");
  CREATE INDEX "_service_pages_v_version_version_updated_at_idx" ON "_service_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_service_pages_v_version_version_created_at_idx" ON "_service_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_service_pages_v_created_at_idx" ON "_service_pages_v" USING btree ("created_at");
  CREATE INDEX "_service_pages_v_updated_at_idx" ON "_service_pages_v" USING btree ("updated_at");
  CREATE INDEX "solution_pages_hero_paragraphs_order_idx" ON "solution_pages_hero_paragraphs" USING btree ("_order");
  CREATE INDEX "solution_pages_hero_paragraphs_parent_id_idx" ON "solution_pages_hero_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "solution_pages_problem_items_order_idx" ON "solution_pages_problem_items" USING btree ("_order");
  CREATE INDEX "solution_pages_problem_items_parent_id_idx" ON "solution_pages_problem_items" USING btree ("_parent_id");
  CREATE INDEX "solution_pages_problem_items_image_image_media_idx" ON "solution_pages_problem_items" USING btree ("image_media_id");
  CREATE INDEX "solution_pages_value_cards_order_idx" ON "solution_pages_value_cards" USING btree ("_order");
  CREATE INDEX "solution_pages_value_cards_parent_id_idx" ON "solution_pages_value_cards" USING btree ("_parent_id");
  CREATE INDEX "solution_pages_value_cards_image_image_media_idx" ON "solution_pages_value_cards" USING btree ("image_media_id");
  CREATE INDEX "solution_pages_features_items_metrics_order_idx" ON "solution_pages_features_items_metrics" USING btree ("_order");
  CREATE INDEX "solution_pages_features_items_metrics_parent_id_idx" ON "solution_pages_features_items_metrics" USING btree ("_parent_id");
  CREATE INDEX "solution_pages_features_items_order_idx" ON "solution_pages_features_items" USING btree ("_order");
  CREATE INDEX "solution_pages_features_items_parent_id_idx" ON "solution_pages_features_items" USING btree ("_parent_id");
  CREATE INDEX "solution_pages_features_items_image_image_media_idx" ON "solution_pages_features_items" USING btree ("image_media_id");
  CREATE INDEX "solution_pages_use_cases_items_order_idx" ON "solution_pages_use_cases_items" USING btree ("_order");
  CREATE INDEX "solution_pages_use_cases_items_parent_id_idx" ON "solution_pages_use_cases_items" USING btree ("_parent_id");
  CREATE INDEX "solution_pages_use_cases_items_image_image_media_idx" ON "solution_pages_use_cases_items" USING btree ("image_media_id");
  CREATE INDEX "solution_pages_case_study_stats_order_idx" ON "solution_pages_case_study_stats" USING btree ("_order");
  CREATE INDEX "solution_pages_case_study_stats_parent_id_idx" ON "solution_pages_case_study_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "solution_pages_slug_idx" ON "solution_pages" USING btree ("slug");
  CREATE INDEX "solution_pages_case_study_logo_case_study_logo_media_idx" ON "solution_pages" USING btree ("case_study_logo_media_id");
  CREATE INDEX "solution_pages_updated_at_idx" ON "solution_pages" USING btree ("updated_at");
  CREATE INDEX "solution_pages_created_at_idx" ON "solution_pages" USING btree ("created_at");
  CREATE INDEX "_solution_pages_v_version_hero_paragraphs_order_idx" ON "_solution_pages_v_version_hero_paragraphs" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_hero_paragraphs_parent_id_idx" ON "_solution_pages_v_version_hero_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_version_problem_items_order_idx" ON "_solution_pages_v_version_problem_items" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_problem_items_parent_id_idx" ON "_solution_pages_v_version_problem_items" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_version_problem_items_image_image_medi_idx" ON "_solution_pages_v_version_problem_items" USING btree ("image_media_id");
  CREATE INDEX "_solution_pages_v_version_value_cards_order_idx" ON "_solution_pages_v_version_value_cards" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_value_cards_parent_id_idx" ON "_solution_pages_v_version_value_cards" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_version_value_cards_image_image_media_idx" ON "_solution_pages_v_version_value_cards" USING btree ("image_media_id");
  CREATE INDEX "_solution_pages_v_version_features_items_metrics_order_idx" ON "_solution_pages_v_version_features_items_metrics" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_features_items_metrics_parent_id_idx" ON "_solution_pages_v_version_features_items_metrics" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_version_features_items_order_idx" ON "_solution_pages_v_version_features_items" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_features_items_parent_id_idx" ON "_solution_pages_v_version_features_items" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_version_features_items_image_image_med_idx" ON "_solution_pages_v_version_features_items" USING btree ("image_media_id");
  CREATE INDEX "_solution_pages_v_version_use_cases_items_order_idx" ON "_solution_pages_v_version_use_cases_items" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_use_cases_items_parent_id_idx" ON "_solution_pages_v_version_use_cases_items" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_version_use_cases_items_image_image_me_idx" ON "_solution_pages_v_version_use_cases_items" USING btree ("image_media_id");
  CREATE INDEX "_solution_pages_v_version_case_study_stats_order_idx" ON "_solution_pages_v_version_case_study_stats" USING btree ("_order");
  CREATE INDEX "_solution_pages_v_version_case_study_stats_parent_id_idx" ON "_solution_pages_v_version_case_study_stats" USING btree ("_parent_id");
  CREATE INDEX "_solution_pages_v_parent_idx" ON "_solution_pages_v" USING btree ("parent_id");
  CREATE INDEX "_solution_pages_v_version_version_slug_idx" ON "_solution_pages_v" USING btree ("version_slug");
  CREATE INDEX "_solution_pages_v_version_case_study_logo_version_case_s_idx" ON "_solution_pages_v" USING btree ("version_case_study_logo_media_id");
  CREATE INDEX "_solution_pages_v_version_version_updated_at_idx" ON "_solution_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_solution_pages_v_version_version_created_at_idx" ON "_solution_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_solution_pages_v_created_at_idx" ON "_solution_pages_v" USING btree ("created_at");
  CREATE INDEX "_solution_pages_v_updated_at_idx" ON "_solution_pages_v" USING btree ("updated_at");
  CREATE INDEX "team_members_bio_order_idx" ON "team_members_bio" USING btree ("_order");
  CREATE INDEX "team_members_bio_parent_id_idx" ON "team_members_bio" USING btree ("_parent_id");
  CREATE INDEX "team_members_photo_idx" ON "team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "_team_members_v_version_bio_order_idx" ON "_team_members_v_version_bio" USING btree ("_order");
  CREATE INDEX "_team_members_v_version_bio_parent_id_idx" ON "_team_members_v_version_bio" USING btree ("_parent_id");
  CREATE INDEX "_team_members_v_parent_idx" ON "_team_members_v" USING btree ("parent_id");
  CREATE INDEX "_team_members_v_version_version_photo_idx" ON "_team_members_v" USING btree ("version_photo_id");
  CREATE INDEX "_team_members_v_version_version_updated_at_idx" ON "_team_members_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_members_v_version_version_created_at_idx" ON "_team_members_v" USING btree ("version_created_at");
  CREATE INDEX "_team_members_v_created_at_idx" ON "_team_members_v" USING btree ("created_at");
  CREATE INDEX "_team_members_v_updated_at_idx" ON "_team_members_v" USING btree ("updated_at");
  CREATE INDEX "testimonials_photo_idx" ON "testimonials" USING btree ("photo_id");
  CREATE INDEX "testimonials_document_idx" ON "testimonials" USING btree ("document_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_photo_idx" ON "_testimonials_v" USING btree ("version_photo_id");
  CREATE INDEX "_testimonials_v_version_version_document_idx" ON "_testimonials_v" USING btree ("version_document_id");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "awards_image_image_media_idx" ON "awards" USING btree ("image_media_id");
  CREATE INDEX "awards_updated_at_idx" ON "awards" USING btree ("updated_at");
  CREATE INDEX "awards_created_at_idx" ON "awards" USING btree ("created_at");
  CREATE INDEX "_awards_v_parent_idx" ON "_awards_v" USING btree ("parent_id");
  CREATE INDEX "_awards_v_version_image_version_image_media_idx" ON "_awards_v" USING btree ("version_image_media_id");
  CREATE INDEX "_awards_v_version_version_updated_at_idx" ON "_awards_v" USING btree ("version_updated_at");
  CREATE INDEX "_awards_v_version_version_created_at_idx" ON "_awards_v" USING btree ("version_created_at");
  CREATE INDEX "_awards_v_created_at_idx" ON "_awards_v" USING btree ("created_at");
  CREATE INDEX "_awards_v_updated_at_idx" ON "_awards_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_blog_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_categories_id");
  CREATE INDEX "payload_locked_documents_rels_blog_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_posts_id");
  CREATE INDEX "payload_locked_documents_rels_jobs_id_idx" ON "payload_locked_documents_rels" USING btree ("jobs_id");
  CREATE INDEX "payload_locked_documents_rels_service_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("service_pages_id");
  CREATE INDEX "payload_locked_documents_rels_solution_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("solution_pages_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_awards_id_idx" ON "payload_locked_documents_rels" USING btree ("awards_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE INDEX "navigation_items_sections_links_order_idx" ON "navigation_items_sections_links" USING btree ("_order");
  CREATE INDEX "navigation_items_sections_links_parent_id_idx" ON "navigation_items_sections_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_sections_order_idx" ON "navigation_items_sections" USING btree ("_order");
  CREATE INDEX "navigation_items_sections_parent_id_idx" ON "navigation_items_sections" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_items_sections_links_order_idx" ON "_navigation_v_version_items_sections_links" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_items_sections_links_parent_id_idx" ON "_navigation_v_version_items_sections_links" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_items_sections_order_idx" ON "_navigation_v_version_items_sections" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_items_sections_parent_id_idx" ON "_navigation_v_version_items_sections" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_items_order_idx" ON "_navigation_v_version_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_items_parent_id_idx" ON "_navigation_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_created_at_idx" ON "_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "_navigation_v" USING btree ("updated_at");
  CREATE INDEX "footer_credentials_order_idx" ON "footer_credentials" USING btree ("_order");
  CREATE INDEX "footer_credentials_parent_id_idx" ON "footer_credentials" USING btree ("_parent_id");
  CREATE INDEX "footer_technology_links_order_idx" ON "footer_technology_links" USING btree ("_order");
  CREATE INDEX "footer_technology_links_parent_id_idx" ON "footer_technology_links" USING btree ("_parent_id");
  CREATE INDEX "footer_service_links_order_idx" ON "footer_service_links" USING btree ("_order");
  CREATE INDEX "footer_service_links_parent_id_idx" ON "footer_service_links" USING btree ("_parent_id");
  CREATE INDEX "footer_company_links_order_idx" ON "footer_company_links" USING btree ("_order");
  CREATE INDEX "footer_company_links_parent_id_idx" ON "footer_company_links" USING btree ("_parent_id");
  CREATE INDEX "footer_networks_order_idx" ON "footer_networks" USING btree ("_order");
  CREATE INDEX "footer_networks_parent_id_idx" ON "footer_networks" USING btree ("_parent_id");
  CREATE INDEX "footer_offices_order_idx" ON "footer_offices" USING btree ("_order");
  CREATE INDEX "footer_offices_parent_id_idx" ON "footer_offices" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_credentials_order_idx" ON "_footer_v_version_credentials" USING btree ("_order");
  CREATE INDEX "_footer_v_version_credentials_parent_id_idx" ON "_footer_v_version_credentials" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_technology_links_order_idx" ON "_footer_v_version_technology_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_technology_links_parent_id_idx" ON "_footer_v_version_technology_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_service_links_order_idx" ON "_footer_v_version_service_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_service_links_parent_id_idx" ON "_footer_v_version_service_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_company_links_order_idx" ON "_footer_v_version_company_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_company_links_parent_id_idx" ON "_footer_v_version_company_links" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_networks_order_idx" ON "_footer_v_version_networks" USING btree ("_order");
  CREATE INDEX "_footer_v_version_networks_parent_id_idx" ON "_footer_v_version_networks" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_offices_order_idx" ON "_footer_v_version_offices" USING btree ("_order");
  CREATE INDEX "_footer_v_version_offices_parent_id_idx" ON "_footer_v_version_offices" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "careers_page_paragraphs_order_idx" ON "careers_page_paragraphs" USING btree ("_order");
  CREATE INDEX "careers_page_paragraphs_parent_id_idx" ON "careers_page_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "careers_page_locations_order_idx" ON "careers_page_locations" USING btree ("_order");
  CREATE INDEX "careers_page_locations_parent_id_idx" ON "careers_page_locations" USING btree ("_parent_id");
  CREATE INDEX "careers_page_departments_order_idx" ON "careers_page_departments" USING btree ("_order");
  CREATE INDEX "careers_page_departments_parent_id_idx" ON "careers_page_departments" USING btree ("_parent_id");
  CREATE INDEX "careers_page_hero_image_idx" ON "careers_page" USING btree ("hero_image_id");
  CREATE INDEX "_careers_page_v_version_paragraphs_order_idx" ON "_careers_page_v_version_paragraphs" USING btree ("_order");
  CREATE INDEX "_careers_page_v_version_paragraphs_parent_id_idx" ON "_careers_page_v_version_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_careers_page_v_version_locations_order_idx" ON "_careers_page_v_version_locations" USING btree ("_order");
  CREATE INDEX "_careers_page_v_version_locations_parent_id_idx" ON "_careers_page_v_version_locations" USING btree ("_parent_id");
  CREATE INDEX "_careers_page_v_version_departments_order_idx" ON "_careers_page_v_version_departments" USING btree ("_order");
  CREATE INDEX "_careers_page_v_version_departments_parent_id_idx" ON "_careers_page_v_version_departments" USING btree ("_parent_id");
  CREATE INDEX "_careers_page_v_version_version_hero_image_idx" ON "_careers_page_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_careers_page_v_created_at_idx" ON "_careers_page_v" USING btree ("created_at");
  CREATE INDEX "_careers_page_v_updated_at_idx" ON "_careers_page_v" USING btree ("updated_at");
  CREATE INDEX "contact_page_form_title_order_idx" ON "contact_page_form_title" USING btree ("_order");
  CREATE INDEX "contact_page_form_title_parent_id_idx" ON "contact_page_form_title" USING btree ("_parent_id");
  CREATE INDEX "contact_page_form_bullets_order_idx" ON "contact_page_form_bullets" USING btree ("_order");
  CREATE INDEX "contact_page_form_bullets_parent_id_idx" ON "contact_page_form_bullets" USING btree ("_parent_id");
  CREATE INDEX "contact_page_form_help_options_order_idx" ON "contact_page_form_help_options" USING btree ("_order");
  CREATE INDEX "contact_page_form_help_options_parent_id_idx" ON "contact_page_form_help_options" USING btree ("_parent_id");
  CREATE INDEX "contact_page_ways_cards_order_idx" ON "contact_page_ways_cards" USING btree ("_order");
  CREATE INDEX "contact_page_ways_cards_parent_id_idx" ON "contact_page_ways_cards" USING btree ("_parent_id");
  CREATE INDEX "contact_page_promo_image_idx" ON "contact_page" USING btree ("promo_image_id");
  CREATE INDEX "_contact_page_v_version_form_title_order_idx" ON "_contact_page_v_version_form_title" USING btree ("_order");
  CREATE INDEX "_contact_page_v_version_form_title_parent_id_idx" ON "_contact_page_v_version_form_title" USING btree ("_parent_id");
  CREATE INDEX "_contact_page_v_version_form_bullets_order_idx" ON "_contact_page_v_version_form_bullets" USING btree ("_order");
  CREATE INDEX "_contact_page_v_version_form_bullets_parent_id_idx" ON "_contact_page_v_version_form_bullets" USING btree ("_parent_id");
  CREATE INDEX "_contact_page_v_version_form_help_options_order_idx" ON "_contact_page_v_version_form_help_options" USING btree ("_order");
  CREATE INDEX "_contact_page_v_version_form_help_options_parent_id_idx" ON "_contact_page_v_version_form_help_options" USING btree ("_parent_id");
  CREATE INDEX "_contact_page_v_version_ways_cards_order_idx" ON "_contact_page_v_version_ways_cards" USING btree ("_order");
  CREATE INDEX "_contact_page_v_version_ways_cards_parent_id_idx" ON "_contact_page_v_version_ways_cards" USING btree ("_parent_id");
  CREATE INDEX "_contact_page_v_version_version_promo_image_idx" ON "_contact_page_v" USING btree ("version_promo_image_id");
  CREATE INDEX "_contact_page_v_created_at_idx" ON "_contact_page_v" USING btree ("created_at");
  CREATE INDEX "_contact_page_v_updated_at_idx" ON "_contact_page_v" USING btree ("updated_at");
  CREATE INDEX "about_page_work_items_order_idx" ON "about_page_work_items" USING btree ("_order");
  CREATE INDEX "about_page_work_items_parent_id_idx" ON "about_page_work_items" USING btree ("_parent_id");
  CREATE INDEX "about_page_work_items_image_image_media_idx" ON "about_page_work_items" USING btree ("image_media_id");
  CREATE INDEX "about_page_story_paragraphs_order_idx" ON "about_page_story_paragraphs" USING btree ("_order");
  CREATE INDEX "about_page_story_paragraphs_parent_id_idx" ON "about_page_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "about_page_values_order_idx" ON "about_page_values" USING btree ("_order");
  CREATE INDEX "about_page_values_parent_id_idx" ON "about_page_values" USING btree ("_parent_id");
  CREATE INDEX "about_page_team_intro_order_idx" ON "about_page_team_intro" USING btree ("_order");
  CREATE INDEX "about_page_team_intro_parent_id_idx" ON "about_page_team_intro" USING btree ("_parent_id");
  CREATE INDEX "about_page_divisions_order_idx" ON "about_page_divisions" USING btree ("_order");
  CREATE INDEX "about_page_divisions_parent_id_idx" ON "about_page_divisions" USING btree ("_parent_id");
  CREATE INDEX "about_page_hero_poster_hero_poster_media_idx" ON "about_page" USING btree ("hero_poster_media_id");
  CREATE INDEX "_about_page_v_version_work_items_order_idx" ON "_about_page_v_version_work_items" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_work_items_parent_id_idx" ON "_about_page_v_version_work_items" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_work_items_image_image_media_idx" ON "_about_page_v_version_work_items" USING btree ("image_media_id");
  CREATE INDEX "_about_page_v_version_story_paragraphs_order_idx" ON "_about_page_v_version_story_paragraphs" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_story_paragraphs_parent_id_idx" ON "_about_page_v_version_story_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_values_order_idx" ON "_about_page_v_version_values" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_values_parent_id_idx" ON "_about_page_v_version_values" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_team_intro_order_idx" ON "_about_page_v_version_team_intro" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_team_intro_parent_id_idx" ON "_about_page_v_version_team_intro" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_divisions_order_idx" ON "_about_page_v_version_divisions" USING btree ("_order");
  CREATE INDEX "_about_page_v_version_divisions_parent_id_idx" ON "_about_page_v_version_divisions" USING btree ("_parent_id");
  CREATE INDEX "_about_page_v_version_hero_poster_version_hero_poster_me_idx" ON "_about_page_v" USING btree ("version_hero_poster_media_id");
  CREATE INDEX "_about_page_v_created_at_idx" ON "_about_page_v" USING btree ("created_at");
  CREATE INDEX "_about_page_v_updated_at_idx" ON "_about_page_v" USING btree ("updated_at");
  CREATE INDEX "home_page_projects_order_idx" ON "home_page_projects" USING btree ("_order");
  CREATE INDEX "home_page_projects_parent_id_idx" ON "home_page_projects" USING btree ("_parent_id");
  CREATE INDEX "home_page_projects_image_image_media_idx" ON "home_page_projects" USING btree ("image_media_id");
  CREATE INDEX "_home_page_v_version_projects_order_idx" ON "_home_page_v_version_projects" USING btree ("_order");
  CREATE INDEX "_home_page_v_version_projects_parent_id_idx" ON "_home_page_v_version_projects" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_version_projects_image_image_media_idx" ON "_home_page_v_version_projects" USING btree ("image_media_id");
  CREATE INDEX "_home_page_v_created_at_idx" ON "_home_page_v" USING btree ("created_at");
  CREATE INDEX "_home_page_v_updated_at_idx" ON "_home_page_v" USING btree ("updated_at");
  CREATE INDEX "shared_sections_stats_order_idx" ON "shared_sections_stats" USING btree ("_order");
  CREATE INDEX "shared_sections_stats_parent_id_idx" ON "shared_sections_stats" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_experience_stats_order_idx" ON "shared_sections_experience_stats" USING btree ("_order");
  CREATE INDEX "shared_sections_experience_stats_parent_id_idx" ON "shared_sections_experience_stats" USING btree ("_parent_id");
  CREATE INDEX "shared_sections_experience_image_experience_image_media_idx" ON "shared_sections" USING btree ("experience_image_media_id");
  CREATE INDEX "_shared_sections_v_version_stats_order_idx" ON "_shared_sections_v_version_stats" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_version_stats_parent_id_idx" ON "_shared_sections_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_version_experience_stats_order_idx" ON "_shared_sections_v_version_experience_stats" USING btree ("_order");
  CREATE INDEX "_shared_sections_v_version_experience_stats_parent_id_idx" ON "_shared_sections_v_version_experience_stats" USING btree ("_parent_id");
  CREATE INDEX "_shared_sections_v_version_experience_image_version_expe_idx" ON "_shared_sections_v" USING btree ("version_experience_image_media_id");
  CREATE INDEX "_shared_sections_v_created_at_idx" ON "_shared_sections_v" USING btree ("created_at");
  CREATE INDEX "_shared_sections_v_updated_at_idx" ON "_shared_sections_v" USING btree ("updated_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "blog_categories" CASCADE;
  DROP TABLE "_blog_categories_v" CASCADE;
  DROP TABLE "blog_posts" CASCADE;
  DROP TABLE "_blog_posts_v" CASCADE;
  DROP TABLE "jobs" CASCADE;
  DROP TABLE "_jobs_v" CASCADE;
  DROP TABLE "service_pages_hero_paragraphs" CASCADE;
  DROP TABLE "service_pages_dark_intro_paragraphs" CASCADE;
  DROP TABLE "service_pages_features" CASCADE;
  DROP TABLE "service_pages_carousel_items" CASCADE;
  DROP TABLE "service_pages_value_cards" CASCADE;
  DROP TABLE "service_pages" CASCADE;
  DROP TABLE "_service_pages_v_version_hero_paragraphs" CASCADE;
  DROP TABLE "_service_pages_v_version_dark_intro_paragraphs" CASCADE;
  DROP TABLE "_service_pages_v_version_features" CASCADE;
  DROP TABLE "_service_pages_v_version_carousel_items" CASCADE;
  DROP TABLE "_service_pages_v_version_value_cards" CASCADE;
  DROP TABLE "_service_pages_v" CASCADE;
  DROP TABLE "solution_pages_hero_paragraphs" CASCADE;
  DROP TABLE "solution_pages_problem_items" CASCADE;
  DROP TABLE "solution_pages_value_cards" CASCADE;
  DROP TABLE "solution_pages_features_items_metrics" CASCADE;
  DROP TABLE "solution_pages_features_items" CASCADE;
  DROP TABLE "solution_pages_use_cases_items" CASCADE;
  DROP TABLE "solution_pages_case_study_stats" CASCADE;
  DROP TABLE "solution_pages" CASCADE;
  DROP TABLE "_solution_pages_v_version_hero_paragraphs" CASCADE;
  DROP TABLE "_solution_pages_v_version_problem_items" CASCADE;
  DROP TABLE "_solution_pages_v_version_value_cards" CASCADE;
  DROP TABLE "_solution_pages_v_version_features_items_metrics" CASCADE;
  DROP TABLE "_solution_pages_v_version_features_items" CASCADE;
  DROP TABLE "_solution_pages_v_version_use_cases_items" CASCADE;
  DROP TABLE "_solution_pages_v_version_case_study_stats" CASCADE;
  DROP TABLE "_solution_pages_v" CASCADE;
  DROP TABLE "team_members_bio" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "_team_members_v_version_bio" CASCADE;
  DROP TABLE "_team_members_v" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "awards" CASCADE;
  DROP TABLE "_awards_v" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  DROP TABLE "navigation_items_sections_links" CASCADE;
  DROP TABLE "navigation_items_sections" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "_navigation_v_version_items_sections_links" CASCADE;
  DROP TABLE "_navigation_v_version_items_sections" CASCADE;
  DROP TABLE "_navigation_v_version_items" CASCADE;
  DROP TABLE "_navigation_v" CASCADE;
  DROP TABLE "footer_credentials" CASCADE;
  DROP TABLE "footer_technology_links" CASCADE;
  DROP TABLE "footer_service_links" CASCADE;
  DROP TABLE "footer_company_links" CASCADE;
  DROP TABLE "footer_networks" CASCADE;
  DROP TABLE "footer_offices" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "_footer_v_version_credentials" CASCADE;
  DROP TABLE "_footer_v_version_technology_links" CASCADE;
  DROP TABLE "_footer_v_version_service_links" CASCADE;
  DROP TABLE "_footer_v_version_company_links" CASCADE;
  DROP TABLE "_footer_v_version_networks" CASCADE;
  DROP TABLE "_footer_v_version_offices" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "careers_page_paragraphs" CASCADE;
  DROP TABLE "careers_page_locations" CASCADE;
  DROP TABLE "careers_page_departments" CASCADE;
  DROP TABLE "careers_page" CASCADE;
  DROP TABLE "_careers_page_v_version_paragraphs" CASCADE;
  DROP TABLE "_careers_page_v_version_locations" CASCADE;
  DROP TABLE "_careers_page_v_version_departments" CASCADE;
  DROP TABLE "_careers_page_v" CASCADE;
  DROP TABLE "contact_page_form_title" CASCADE;
  DROP TABLE "contact_page_form_bullets" CASCADE;
  DROP TABLE "contact_page_form_help_options" CASCADE;
  DROP TABLE "contact_page_ways_cards" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "_contact_page_v_version_form_title" CASCADE;
  DROP TABLE "_contact_page_v_version_form_bullets" CASCADE;
  DROP TABLE "_contact_page_v_version_form_help_options" CASCADE;
  DROP TABLE "_contact_page_v_version_ways_cards" CASCADE;
  DROP TABLE "_contact_page_v" CASCADE;
  DROP TABLE "about_page_work_items" CASCADE;
  DROP TABLE "about_page_story_paragraphs" CASCADE;
  DROP TABLE "about_page_values" CASCADE;
  DROP TABLE "about_page_team_intro" CASCADE;
  DROP TABLE "about_page_divisions" CASCADE;
  DROP TABLE "about_page" CASCADE;
  DROP TABLE "_about_page_v_version_work_items" CASCADE;
  DROP TABLE "_about_page_v_version_story_paragraphs" CASCADE;
  DROP TABLE "_about_page_v_version_values" CASCADE;
  DROP TABLE "_about_page_v_version_team_intro" CASCADE;
  DROP TABLE "_about_page_v_version_divisions" CASCADE;
  DROP TABLE "_about_page_v" CASCADE;
  DROP TABLE "home_page_projects" CASCADE;
  DROP TABLE "home_page" CASCADE;
  DROP TABLE "_home_page_v_version_projects" CASCADE;
  DROP TABLE "_home_page_v" CASCADE;
  DROP TABLE "shared_sections_stats" CASCADE;
  DROP TABLE "shared_sections_experience_stats" CASCADE;
  DROP TABLE "shared_sections" CASCADE;
  DROP TABLE "_shared_sections_v_version_stats" CASCADE;
  DROP TABLE "_shared_sections_v_version_experience_stats" CASCADE;
  DROP TABLE "_shared_sections_v" CASCADE;
  DROP TYPE "public"."enum_jobs_employment_type";
  DROP TYPE "public"."enum__jobs_v_version_employment_type";
  DROP TYPE "public"."enum_team_members_division";
  DROP TYPE "public"."enum__team_members_v_version_division";
  DROP TYPE "public"."enum_awards_category";
  DROP TYPE "public"."enum__awards_v_version_category";
  DROP TYPE "public"."enum_footer_networks_network";
  DROP TYPE "public"."enum__footer_v_version_networks_network";
  DROP TYPE "public"."enum_contact_page_ways_cards_kind";
  DROP TYPE "public"."enum_contact_page_ways_cards_theme";
  DROP TYPE "public"."enum_contact_page_ways_cards_icon";
  DROP TYPE "public"."enum__contact_page_v_version_ways_cards_kind";
  DROP TYPE "public"."enum__contact_page_v_version_ways_cards_theme";
  DROP TYPE "public"."enum__contact_page_v_version_ways_cards_icon";
  DROP TYPE "public"."enum_about_page_divisions_division";
  DROP TYPE "public"."enum__about_page_v_version_divisions_division";`)
}
